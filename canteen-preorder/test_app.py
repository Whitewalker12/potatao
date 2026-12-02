"""
Tests for Canteen Pre-order. Run them with:   python -m pytest -q

Each test uses a fresh, empty database file in a temporary folder.
"""

import threading

import pytest

import app as canteen
from app import Refused, connect, init_db, place_order, mark_picked_up, delete_item, add_item

DAY = "2026-12-02"
NEXT_DAY = "2026-12-03"


@pytest.fixture
def db_path(tmp_path):
    path = str(tmp_path / "test.db")
    init_db(path, seed=False)
    conn = connect(path)
    conn.executemany(
        "INSERT INTO menu (name, price, stock) VALUES (?, ?, ?)",
        [("Samosa", 15, 30), ("Paneer Roll", 60, 1), ("Masala Dosa", 50, 12)],
    )
    conn.close()
    return path


@pytest.fixture
def conn(db_path):
    c = connect(db_path)
    yield c
    c.close()


@pytest.fixture
def client(db_path):
    canteen.app.config.update(TESTING=False, DATABASE=db_path)
    with canteen.app.test_client() as c:
        yield c


def login(client, role, pin="1234"):
    return client.post("/login", data={"role": role, "pin": pin})


def item_id(conn, name):
    return conn.execute("SELECT item_id FROM menu WHERE name = ?", (name,)).fetchone()[0]


def stock(conn, name):
    return conn.execute("SELECT stock FROM menu WHERE name = ?", (name,)).fetchone()[0]


def order_count(conn):
    return conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]


# ---------------------------------------------------------------- the rules
def test_total_is_price_times_quantity_and_stock_goes_down(conn):
    order_id, total = place_order(conn, item_id(conn, "Samosa"), "Priya", 3, "12:30", DAY)
    assert total == 45
    assert stock(conn, "Samosa") == 27
    row = conn.execute("SELECT * FROM orders WHERE order_id = ?", (order_id,)).fetchone()
    assert (row["quantity"], row["total"], row["picked_up"]) == (3, 45, 0)


def test_quantity_more_than_stock_is_refused_and_changes_nothing(conn):
    with pytest.raises(Refused, match="Only 30 Samosa left"):
        place_order(conn, item_id(conn, "Samosa"), "Priya", 31, "12:30", DAY)
    assert stock(conn, "Samosa") == 30
    assert order_count(conn) == 0


def test_last_portion_then_refusal_for_next_student(conn):
    roll = item_id(conn, "Paneer Roll")
    place_order(conn, roll, "Priya", 1, "12:30", DAY)
    with pytest.raises(Refused, match="sold out"):
        place_order(conn, roll, "Rahul", 1, "12:30", DAY)
    assert stock(conn, "Paneer Roll") == 0
    assert order_count(conn) == 1


def test_slot_takes_at_most_ten_orders_and_refusal_changes_nothing(conn):
    samosa = item_id(conn, "Samosa")
    for i in range(10):
        place_order(conn, samosa, f"Student {i}", 1, "13:00", DAY)
    with pytest.raises(Refused, match="13:00 pickup slot is full"):
        place_order(conn, samosa, "Late student", 1, "13:00", DAY)
    assert stock(conn, "Samosa") == 20          # only the 10 accepted orders took stock
    assert order_count(conn) == 10


def test_full_slot_message_suggests_a_free_slot(conn):
    samosa = item_id(conn, "Samosa")
    for i in range(10):
        place_order(conn, samosa, f"S{i}", 1, "12:00", DAY)
    with pytest.raises(Refused, match="for example 12:15"):
        place_order(conn, samosa, "Late", 1, "12:00", DAY)


def test_slot_limit_is_per_day(conn):
    samosa = item_id(conn, "Samosa")
    for i in range(10):
        place_order(conn, samosa, f"S{i}", 1, "13:00", DAY)
    place_order(conn, samosa, "Tomorrow", 1, "13:00", NEXT_DAY)   # a new day: allowed


def test_stock_is_checked_even_when_slot_is_also_full(conn):
    samosa, roll = item_id(conn, "Samosa"), item_id(conn, "Paneer Roll")
    for i in range(10):
        place_order(conn, samosa, f"S{i}", 1, "13:00", DAY)
    with pytest.raises(Refused):
        place_order(conn, roll, "Late", 5, "13:00", DAY)
    assert stock(conn, "Paneer Roll") == 1 and order_count(conn) == 10


def test_unknown_slot_and_unknown_item_are_refused(conn):
    with pytest.raises(Refused, match="pickup slot"):
        place_order(conn, item_id(conn, "Samosa"), "Priya", 1, "09:00", DAY)
    with pytest.raises(Refused, match="choose an item"):
        place_order(conn, 999, "Priya", 1, "12:30", DAY)
    assert order_count(conn) == 0


def test_two_students_clicking_together_for_the_last_portion(db_path):
    """WATCH OUT case: exactly one of two simultaneous orders may get the last roll."""
    results = []
    start = threading.Barrier(2)

    def try_to_order(name):
        c = connect(db_path)
        roll = item_id(c, "Paneer Roll")
        start.wait()
        try:
            place_order(c, roll, name, 1, "12:30", DAY)
            results.append("ok")
        except Refused:
            results.append("refused")
        finally:
            c.close()

    threads = [threading.Thread(target=try_to_order, args=(n,)) for n in ("A", "B")]
    for t in threads:
        t.start()
    for t in threads:
        t.join()

    assert sorted(results) == ["ok", "refused"]
    c = connect(db_path)
    assert stock(c, "Paneer Roll") == 0
    c.close()


def test_picking_up_twice_is_refused(conn):
    order_id, _ = place_order(conn, item_id(conn, "Samosa"), "Priya", 1, "12:30", DAY)
    mark_picked_up(conn, order_id)
    with pytest.raises(Refused, match="already picked up"):
        mark_picked_up(conn, order_id)
    with pytest.raises(Refused, match="no order number 999"):
        mark_picked_up(conn, 999)


def test_only_never_ordered_items_can_be_deleted(conn):
    place_order(conn, item_id(conn, "Samosa"), "Priya", 1, "12:30", DAY)
    with pytest.raises(Refused, match="ordered before"):
        delete_item(conn, item_id(conn, "Samosa"))
    assert delete_item(conn, item_id(conn, "Masala Dosa")) == "Masala Dosa"


def test_same_item_name_cannot_be_added_twice(conn):
    with pytest.raises(Refused, match="already on the menu"):
        add_item(conn, "samosa", 10, 5)


# ---------------------------------------------------------------- the web pages
def test_order_through_the_page_shows_the_receipt(client, conn):
    login(client, "student")
    r = client.post("/order", data={"customer_name": "Priya", "item_id": item_id(conn, "Samosa"),
                                    "quantity": "2", "pickup_slot": "12:30"}, follow_redirects=True)
    assert r.status_code == 200
    assert b"Order #1 placed. Total Rs 30." in r.data
    assert b"Rs 30" in r.data


def test_price_sent_by_the_browser_is_ignored(client, conn):
    login(client, "student")
    client.post("/order", data={"customer_name": "Priya", "item_id": item_id(conn, "Samosa"),
                                "quantity": "2", "pickup_slot": "12:30", "price": "1", "total": "1"})
    assert conn.execute("SELECT total FROM orders").fetchone()[0] == 30


@pytest.mark.parametrize("quantity, message", [
    ("abc", b"must be a whole number"),
    ("2.5", b"must be a whole number"),
    ("0", b"between 1 and 20"),
    ("-3", b"between 1 and 20"),
    ("99999999999999999999999", b"between 1 and 20"),
    ("", b"Please enter the quantity"),
])
def test_bad_quantity_gets_a_friendly_message(client, conn, quantity, message):
    login(client, "student")
    r = client.post("/order", data={"customer_name": "Priya", "item_id": item_id(conn, "Samosa"),
                                    "quantity": quantity, "pickup_slot": "12:30"})
    assert r.status_code == 400
    assert message in r.data
    assert order_count(conn) == 0


def test_missing_name_and_item_get_friendly_messages(client, conn):
    login(client, "student")
    r = client.post("/order", data={"customer_name": "  ", "item_id": "1", "quantity": "1", "pickup_slot": "12:30"})
    assert b"Please enter your name" in r.data
    r = client.post("/order", data={"customer_name": "Priya", "item_id": "", "quantity": "1", "pickup_slot": "12:30"})
    assert b"Please choose an item" in r.data
    assert order_count(conn) == 0


def test_refused_order_keeps_what_the_student_typed(client, conn):
    login(client, "student")
    r = client.post("/order", data={"customer_name": "Priya", "item_id": item_id(conn, "Paneer Roll"),
                                    "quantity": "4", "pickup_slot": "12:45"})
    assert b"Only 1 Paneer Roll left, but you asked for 4." in r.data
    assert b'value="Priya"' in r.data


def test_summary_page_with_no_orders_shows_zero(client):
    login(client, "manager")
    r = client.get("/manager/summary")
    assert r.status_code == 200
    assert b"Rs 0" in r.data and b"No orders yet" in r.data


def test_summary_shows_sales_best_seller_and_ties(client, conn):
    place_order(conn, item_id(conn, "Samosa"), "A", 4, "12:30", DAY)     # Rs 60
    place_order(conn, item_id(conn, "Masala Dosa"), "B", 4, "12:30", DAY)  # Rs 200
    login(client, "manager")
    r = client.get("/manager/summary")
    assert b"Rs 260" in r.data
    assert b"Masala Dosa &amp; Samosa" in r.data    # a tie: both shown
    assert b"Rs 130" in r.data                       # AVG(total)


def test_student_cannot_open_manager_pages(client):
    assert login(client, "manager", pin="0000").status_code == 302
    r = client.get("/manager/menu", follow_redirects=True)
    assert b"Please choose who you are first" in r.data
    login(client, "student")
    r = client.get("/manager/summary", follow_redirects=True)
    assert b"Only the canteen manager" in r.data


def test_manager_can_add_change_and_delete(client, conn):
    login(client, "manager")
    r = client.post("/manager/menu/add", data={"name": "Aloo Paratha", "price": "45", "stock": "10"},
                    follow_redirects=True)
    assert b"Aloo Paratha added" in r.data
    pid = item_id(conn, "Aloo Paratha")
    r = client.post(f"/manager/menu/{pid}/update", data={"price": "50", "stock": "abc"}, follow_redirects=True)
    assert b"The stock must be a whole number" in r.data
    client.post(f"/manager/menu/{pid}/update", data={"price": "50", "stock": "7"})
    assert conn.execute("SELECT price, stock FROM menu WHERE item_id = ?", (pid,)).fetchone()[:] == (50, 7)
    r = client.post(f"/manager/menu/{pid}/delete", follow_redirects=True)
    assert b"Aloo Paratha deleted" in r.data


def test_slots_page_and_pickup_button(client, conn):
    order_id, _ = place_order(conn, item_id(conn, "Samosa"), "Priya", 2, "12:30", canteen.today())
    login(client, "student")
    r = client.get("/slots?slot=12:30")
    assert b"Priya" in r.data and b"Still to prepare" in r.data
    r = client.post(f"/orders/{order_id}/pickup", data={"slot": "12:30"}, follow_redirects=True)
    assert f"Order #{order_id} marked as picked up.".encode() in r.data
    r = client.post(f"/orders/{order_id}/pickup", data={"slot": "12:30"}, follow_redirects=True)
    assert b"already picked up" in r.data


def test_unknown_pages_and_wrong_methods_are_friendly(client):
    login(client, "student")
    r = client.get("/receipt/12345")
    assert r.status_code == 404 and b"Page not found" in r.data
    r = client.get("/orders/1/pickup")
    assert r.status_code == 405 and b"Use the buttons" in r.data
    r = client.get("/slots?slot=nonsense")
    assert r.status_code == 200 and b"Please choose a pickup slot" in r.data
