"""
Canteen Pre-order  (Programming Lab-I evaluation project, Project 5)

Students order a snack for a pickup slot. The canteen manager looks after the
menu, sees what to prepare for each slot, and reads the sales summary.

Start it with:   python app.py
Then open:       http://127.0.0.1:5000

Two kinds of user (like the Vending Machine's customer and owner):
  * Student  - orders a snack, sees the orders for a slot, marks an order picked up
  * Manager  - adds menu items, changes price or stock, deletes unused items,
               sees the summary page. Needs the manager PIN (1234 unless changed).

The rules that must never break (checked in place_order below):
  1. Quantity cannot be more than the stock.
  2. A pickup slot takes at most 10 orders (per day).
  3. Total = price x quantity (the price is read from the database, never from the form).
  A refused order changes nothing.
"""

import os
import secrets
import sqlite3
from datetime import date
from functools import wraps

from flask import Flask, abort, flash, g, redirect, render_template, request, session, url_for

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# ---------------------------------------------------------------------------
# Settings
# ---------------------------------------------------------------------------
PICKUP_SLOTS = ["12:00", "12:15", "12:30", "12:45", "13:00", "13:15", "13:30", "13:45"]
SLOT_LIMIT = 10      # a pickup slot takes at most this many orders each day
MAX_QUANTITY = 20    # biggest single order
MAX_PRICE = 1000     # rupees
MAX_STOCK = 1000

# Put on the menu the very first time the app runs, so there is something to order.
SAMPLE_MENU = [
    ("Samosa", 15, 30),
    ("Vada Pav", 20, 25),
    ("Veg Sandwich", 40, 15),
    ("Masala Dosa", 50, 12),
    ("Paneer Roll", 60, 8),
    ("Cold Coffee", 35, 20),
]

app = Flask(__name__)
app.config["DATABASE"] = os.environ.get("CANTEEN_DB", os.path.join(BASE_DIR, "canteen.db"))
app.config["MANAGER_PIN"] = os.environ.get("CANTEEN_MANAGER_PIN", "1234")
app.secret_key = os.environ.get("SECRET_KEY") or secrets.token_hex(16)


class Refused(Exception):
    """Raised when input is bad or a rule says no. The message is shown to the user."""


# ---------------------------------------------------------------------------
# Database helpers
# ---------------------------------------------------------------------------
def connect(path):
    """Open the SQLite file.

    isolation_level=None means *we* decide where a transaction starts (BEGIN) and
    ends (COMMIT / ROLLBACK). timeout=10 means: if another order holds the lock,
    wait up to 10 seconds for it instead of failing straight away.
    """
    conn = sqlite3.connect(path, timeout=10, isolation_level=None)
    conn.row_factory = sqlite3.Row          # lets us write row["name"] instead of row[1]
    conn.execute("PRAGMA foreign_keys = ON")  # make REFERENCES menu(item_id) actually checked
    return conn


def init_db(path, seed=True):
    """Create the tables if they are missing. Add the sample menu to a brand-new file."""
    is_new_file = not os.path.exists(path)
    conn = connect(path)
    with open(os.path.join(BASE_DIR, "schema.sql"), encoding="utf-8") as f:
        conn.executescript(f.read())
    if is_new_file and seed:
        conn.executemany("INSERT INTO menu (name, price, stock) VALUES (?, ?, ?)", SAMPLE_MENU)
    conn.close()


def get_db():
    """One connection per web request, closed automatically at the end."""
    if "db" not in g:
        g.db = connect(app.config["DATABASE"])
    return g.db


@app.teardown_appcontext
def close_db(_error):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def today():
    return date.today().isoformat()


# ---------------------------------------------------------------------------
# Reading form input safely (bad input becomes a friendly message, never a crash)
# ---------------------------------------------------------------------------
def read_text(form, field, label, max_len=40):
    value = form.get(field, "").strip()
    if not value:
        raise Refused(f"Please enter {label}.")
    if len(value) > max_len:
        raise Refused(f"That is too long for {label}. Please use at most {max_len} characters.")
    return value


def read_whole_number(form, field, label, low, high):
    text = form.get(field, "").strip()
    if not text:
        raise Refused(f"Please enter the {label}.")
    try:
        number = int(text)
    except ValueError:
        shown = text if len(text) <= 12 else text[:12] + "..."
        raise Refused(f"The {label} must be a whole number like 1, 2 or 3. You typed '{shown}'.")
    if number < low or number > high:
        raise Refused(f"The {label} must be between {low} and {high}.")
    return number


# ---------------------------------------------------------------------------
# The rules (plain functions: they take a connection, so they are easy to test)
# ---------------------------------------------------------------------------
def slot_counts(conn, order_date):
    """How many orders each pickup slot already has on this day, e.g. {'12:00': 3, ...}."""
    counts = {slot: 0 for slot in PICKUP_SLOTS}
    rows = conn.execute(
        "SELECT pickup_slot, COUNT(*) AS n FROM orders WHERE order_date = ? GROUP BY pickup_slot",
        (order_date,),
    )
    for row in rows:
        counts[row["pickup_slot"]] = row["n"]
    return counts


def place_order(conn, item_id, customer_name, quantity, pickup_slot, order_date):
    """THE RISKY ACTION. Returns (order_id, total) or raises Refused.

    Both rules are checked before anything is saved, and everything happens inside
    one transaction, so a refused order changes nothing.
    """
    if pickup_slot not in PICKUP_SLOTS:
        raise Refused("Please choose a pickup slot from the list.")

    # BEGIN IMMEDIATE takes the write lock now. If two students click "Order" at the
    # same moment, the second one waits here until the first has finished, and then
    # sees the new (lower) stock. So two people can never both get the last portion.
    conn.execute("BEGIN IMMEDIATE")
    try:
        item = conn.execute(
            "SELECT name, price, stock FROM menu WHERE item_id = ?", (item_id,)
        ).fetchone()
        if item is None:
            raise Refused("Please choose an item from the menu.")

        # Rule 1: quantity cannot be more than the stock.
        if item["stock"] == 0:
            raise Refused(f"Sorry, {item['name']} is sold out.")
        if quantity > item["stock"]:
            raise Refused(
                f"Only {item['stock']} {item['name']} left, but you asked for {quantity}."
            )

        # Rule 2: a pickup slot takes at most SLOT_LIMIT orders.
        taken = conn.execute(
            "SELECT COUNT(*) FROM orders WHERE pickup_slot = ? AND order_date = ?",
            (pickup_slot, order_date),
        ).fetchone()[0]
        if taken >= SLOT_LIMIT:
            message = f"The {pickup_slot} pickup slot is full ({SLOT_LIMIT} orders)."
            counts = slot_counts(conn, order_date)
            # Suggest the next free slot after this one (or an earlier one if none is later).
            position = PICKUP_SLOTS.index(pickup_slot)
            later_then_earlier = PICKUP_SLOTS[position + 1:] + PICKUP_SLOTS[:position]
            free = [s for s in later_then_earlier if counts[s] < SLOT_LIMIT]
            if free:
                message += f" Please choose another slot, for example {free[0]}."
            raise Refused(message)

        # Rule 3: total = price x quantity, using the price stored in the database.
        total = item["price"] * quantity

        # Both checks passed: now (and only now) change the database.
        # The "AND stock >= ?" guard is a second safety net: the UPDATE simply
        # does nothing if the stock is somehow too low.
        updated = conn.execute(
            "UPDATE menu SET stock = stock - ? WHERE item_id = ? AND stock >= ?",
            (quantity, item_id, quantity),
        )
        if updated.rowcount != 1:
            raise Refused(f"Sorry, someone just bought the last {item['name']}.")

        cur = conn.execute(
            "INSERT INTO orders (item_id, customer_name, quantity, total, pickup_slot, order_date)"
            " VALUES (?, ?, ?, ?, ?, ?)",
            (item_id, customer_name, quantity, total, pickup_slot, order_date),
        )
        conn.execute("COMMIT")   # stock change and new order are saved together
        return cur.lastrowid, total
    except BaseException:
        conn.execute("ROLLBACK")  # undo everything since BEGIN
        raise


def mark_picked_up(conn, order_id):
    # Guarded UPDATE: it only changes an order that is not picked up yet,
    # so pressing the button twice cannot do anything the second time.
    cur = conn.execute(
        "UPDATE orders SET picked_up = 1 WHERE order_id = ? AND picked_up = 0", (order_id,)
    )
    if cur.rowcount == 1:
        return
    if conn.execute("SELECT 1 FROM orders WHERE order_id = ?", (order_id,)).fetchone() is None:
        raise Refused(f"There is no order number {order_id}.")
    raise Refused(f"Order #{order_id} was already picked up.")


def add_item(conn, name, price, stock):
    try:
        conn.execute("INSERT INTO menu (name, price, stock) VALUES (?, ?, ?)", (name, price, stock))
    except sqlite3.IntegrityError:
        raise Refused(f"{name} is already on the menu. Change its stock instead.")


def update_item(conn, item_id, price, stock):
    cur = conn.execute(
        "UPDATE menu SET price = ?, stock = ? WHERE item_id = ?", (price, stock, item_id)
    )
    if cur.rowcount != 1:
        raise Refused("That item is not on the menu any more.")


def delete_item(conn, item_id):
    item = conn.execute("SELECT name FROM menu WHERE item_id = ?", (item_id,)).fetchone()
    if item is None:
        raise Refused("That item is not on the menu any more.")
    # Delete only if it was never ordered - checked and done in one statement.
    cur = conn.execute(
        "DELETE FROM menu WHERE item_id = ?"
        " AND NOT EXISTS (SELECT 1 FROM orders WHERE orders.item_id = menu.item_id)",
        (item_id,),
    )
    if cur.rowcount != 1:
        raise Refused(
            f"{item['name']} has been ordered before, so it can't be deleted "
            "(old orders still point to it). Set its stock to 0 to stop selling it."
        )
    return item["name"]


def get_summary(conn):
    """Everything on the summary page, worked out with SQL (COUNT, SUM, AVG)."""
    totals = conn.execute(
        "SELECT COUNT(*) AS orders, COALESCE(SUM(total), 0) AS sales,"
        " COALESCE(SUM(quantity), 0) AS portions, AVG(total) AS average"
        " FROM orders"
    ).fetchone()

    # Best-selling item = most portions sold. If two items tie, show both.
    best = conn.execute(
        "SELECT m.name, SUM(o.quantity) AS sold"
        " FROM orders o JOIN menu m ON m.item_id = o.item_id"
        " GROUP BY o.item_id"
        " HAVING SUM(o.quantity) = ("
        "     SELECT MAX(s) FROM (SELECT SUM(quantity) AS s FROM orders GROUP BY item_id))"
        " ORDER BY m.name"
    ).fetchall()

    # LEFT JOIN so an item nobody ordered still shows, with 0 instead of nothing.
    by_item = conn.execute(
        "SELECT m.name, m.price, m.stock, COUNT(o.order_id) AS orders,"
        " COALESCE(SUM(o.quantity), 0) AS sold, COALESCE(SUM(o.total), 0) AS sales"
        " FROM menu m LEFT JOIN orders o ON o.item_id = m.item_id"
        " GROUP BY m.item_id ORDER BY sales DESC, m.name"
    ).fetchall()

    return {
        "orders": totals["orders"],
        "sales": totals["sales"],
        "portions": totals["portions"],
        "average": round(totals["average"]) if totals["average"] is not None else 0,
        "best": best,
        "by_item": by_item,
        "top_sales": max([row["sales"] for row in by_item], default=0),
        "slots_today": slot_counts(conn, today()),
    }


# ---------------------------------------------------------------------------
# Who is using the app (two classes of user)
# ---------------------------------------------------------------------------
def role_required(*roles):
    """Only let users with one of these roles open the page."""
    def decorator(view):
        @wraps(view)
        def wrapped(*args, **kwargs):
            role = session.get("role")
            if role not in roles:
                if role is None:
                    flash("Please choose who you are first.", "error")
                else:
                    flash("Only the canteen manager can open that page.", "error")
                return redirect(url_for("home"))
            return view(*args, **kwargs)
        return wrapped
    return decorator


@app.route("/")
def home():
    return render_template("home.html")


@app.route("/login", methods=["POST"])
def login():
    role = request.form.get("role")
    if role == "student":
        session["role"] = "student"
        return redirect(url_for("order"))
    if role == "manager":
        if request.form.get("pin", "").strip() == app.config["MANAGER_PIN"]:
            session["role"] = "manager"
            flash("Welcome, manager.", "success")
            return redirect(url_for("manager_menu"))
        flash("That PIN is not right. Please try again.", "error")
        return redirect(url_for("home"))
    flash("Please choose Student or Manager.", "error")
    return redirect(url_for("home"))


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("home"))


# ---------------------------------------------------------------------------
# Student side
# ---------------------------------------------------------------------------
def render_order_page(form, status=200):
    conn = get_db()
    menu = conn.execute("SELECT item_id, name, price, stock FROM menu ORDER BY name").fetchall()
    return render_template(
        "order.html",
        menu=menu,
        slots=PICKUP_SLOTS,
        counts=slot_counts(conn, today()),
        slot_limit=SLOT_LIMIT,
        max_quantity=MAX_QUANTITY,
        form=form,
    ), status


@app.route("/order", methods=["GET", "POST"])
@role_required("student", "manager")
def order():
    if request.method == "GET":
        return render_order_page({})

    try:
        name = read_text(request.form, "customer_name", "your name")
        try:
            item_id = int(request.form.get("item_id", ""))
        except ValueError:
            raise Refused("Please choose an item from the menu.")
        quantity = read_whole_number(request.form, "quantity", "quantity", 1, MAX_QUANTITY)
        slot = request.form.get("pickup_slot", "")
        order_id, total = place_order(get_db(), item_id, name, quantity, slot, today())
    except Refused as problem:
        flash(str(problem), "error")
        return render_order_page(request.form, status=400)

    flash(f"Order #{order_id} placed. Total Rs {total}.", "success")
    return redirect(url_for("receipt", order_id=order_id))


@app.route("/receipt/<int:order_id>")
@role_required("student", "manager")
def receipt(order_id):
    row = get_db().execute(
        "SELECT o.*, m.name AS item_name, m.price"
        " FROM orders o JOIN menu m ON m.item_id = o.item_id WHERE o.order_id = ?",
        (order_id,),
    ).fetchone()
    if row is None:
        abort(404)
    return render_template("receipt.html", o=row)


@app.route("/slots")
@role_required("student", "manager")
def slots():
    slot = request.args.get("slot", PICKUP_SLOTS[0])
    if slot not in PICKUP_SLOTS:
        flash("Please choose a pickup slot from the list.", "error")
        slot = PICKUP_SLOTS[0]
    conn = get_db()
    orders = conn.execute(
        "SELECT o.order_id, o.customer_name, o.quantity, o.total, o.picked_up, m.name AS item_name"
        " FROM orders o JOIN menu m ON m.item_id = o.item_id"
        " WHERE o.pickup_slot = ? AND o.order_date = ? ORDER BY o.order_id",
        (slot, today()),
    ).fetchall()
    # What the kitchen still has to make for this slot.
    to_prepare = conn.execute(
        "SELECT m.name, SUM(o.quantity) AS portions"
        " FROM orders o JOIN menu m ON m.item_id = o.item_id"
        " WHERE o.pickup_slot = ? AND o.order_date = ? AND o.picked_up = 0"
        " GROUP BY o.item_id ORDER BY m.name",
        (slot, today()),
    ).fetchall()
    return render_template(
        "slots.html",
        slot=slot,
        slots=PICKUP_SLOTS,
        counts=slot_counts(conn, today()),
        slot_limit=SLOT_LIMIT,
        orders=orders,
        to_prepare=to_prepare,
    )


@app.route("/orders/<int:order_id>/pickup", methods=["POST"])
@role_required("student", "manager")
def pickup(order_id):
    slot = request.form.get("slot", PICKUP_SLOTS[0])
    try:
        mark_picked_up(get_db(), order_id)
        flash(f"Order #{order_id} marked as picked up.", "success")
    except Refused as problem:
        flash(str(problem), "error")
    return redirect(url_for("slots", slot=slot))


# ---------------------------------------------------------------------------
# Manager side
# ---------------------------------------------------------------------------
@app.route("/manager/menu")
@role_required("manager")
def manager_menu():
    menu = get_db().execute(
        "SELECT m.item_id, m.name, m.price, m.stock, COUNT(o.order_id) AS times_ordered"
        " FROM menu m LEFT JOIN orders o ON o.item_id = m.item_id"
        " GROUP BY m.item_id ORDER BY m.name"
    ).fetchall()
    return render_template("manager_menu.html", menu=menu, max_price=MAX_PRICE, max_stock=MAX_STOCK)


@app.route("/manager/menu/add", methods=["POST"])
@role_required("manager")
def manager_add():
    try:
        name = read_text(request.form, "name", "the item name")
        price = read_whole_number(request.form, "price", "price", 1, MAX_PRICE)
        stock = read_whole_number(request.form, "stock", "stock", 0, MAX_STOCK)
        add_item(get_db(), name, price, stock)
        flash(f"{name} added to the menu.", "success")
    except Refused as problem:
        flash(str(problem), "error")
    return redirect(url_for("manager_menu"))


@app.route("/manager/menu/<int:item_id>/update", methods=["POST"])
@role_required("manager")
def manager_update(item_id):
    try:
        price = read_whole_number(request.form, "price", "price", 1, MAX_PRICE)
        stock = read_whole_number(request.form, "stock", "stock", 0, MAX_STOCK)
        update_item(get_db(), item_id, price, stock)
        flash("Saved.", "success")
    except Refused as problem:
        flash(str(problem), "error")
    return redirect(url_for("manager_menu"))


@app.route("/manager/menu/<int:item_id>/delete", methods=["POST"])
@role_required("manager")
def manager_delete(item_id):
    try:
        name = delete_item(get_db(), item_id)
        flash(f"{name} deleted from the menu.", "success")
    except Refused as problem:
        flash(str(problem), "error")
    return redirect(url_for("manager_menu"))


@app.route("/manager/summary")
@role_required("manager")
def manager_summary():
    return render_template("summary.html", s=get_summary(get_db()), slot_limit=SLOT_LIMIT)


# ---------------------------------------------------------------------------
# Friendly error pages: the program never shows a crash to the user
# ---------------------------------------------------------------------------
@app.errorhandler(404)
def not_found(_error):
    return render_template(
        "error.html", title="Page not found",
        message="We couldn't find that page or order. Check the number and try again."), 404


@app.errorhandler(405)
def wrong_method(_error):
    return render_template(
        "error.html", title="Use the buttons",
        message="That page can't be opened directly. Please use the buttons in the app."), 405


@app.errorhandler(500)
def server_error(_error):
    return render_template(
        "error.html", title="Something went wrong",
        message="Sorry, something went wrong on our side. Nothing was saved. Please try again."), 500


if __name__ == "__main__":
    init_db(app.config["DATABASE"])
    # debug=False so a mistake shows our friendly error page, not a crash screen.
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", 5000)), debug=False)
