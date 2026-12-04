# Canteen Pre-order

**Project 5, Evaluation Project, Programming Lab-I** (B.S. Data Science & AI, IIM Sambalpur)

By **Divyansh Jaiswal** (2025BSDSAI038)

Students order a snack for a pickup slot. The canteen manager looks after the menu, sees what to
prepare for each slot, and reads the sales summary. Built with Flask and SQLite, the same size as
the Vending Machine from class.

## Run it

```bash
pip install flask
python app.py
```

Open <http://127.0.0.1:5000>. The first run creates `canteen.db` with a sample menu. To start
fresh, stop the app and delete `canteen.db`.

| User | How to get in | Can do |
|---|---|---|
| Student | Press **Order a snack** | Order (name, item, quantity, slot) and get an order number with the total; see the orders for a slot; mark an order picked up |
| Canteen manager | PIN **1234** | Add a menu item (name, price, stock); change price or stock; delete an item that was never ordered; see the summary |

To change the PIN, set an environment variable before starting the app: `CANTEEN_MANAGER_PIN=4321 python app.py`.

## What we hand in

| # | Required | Where |
|---|---|---|
| 1 | A working Flask app started with `python app.py` | `app.py`, `templates/`, `static/` |
| 2 | A SQLite database with the tables | `schema.sql` (created automatically as `canteen.db`) |
| 3 | Two or more classes of user | Student and Manager (PIN-protected) |
| 4 | Never breaks; friendly messages for bad input | Every input is checked; friendly 404, 405 and 500 pages; 28 tests |
| 5 | One summary page worked out with SQL | **Summary** page: `SUM`, `COUNT`, `AVG` |
| 6 | A PPT | `presentation/Canteen_Preorder.pptx` (speaker notes on every slide) |
| 7 | A small demo | `demo/Canteen_Preorder_Demo.mp4` (2:21 captioned video), plus screenshots `demo/01-home.png` … `demo/10-delete-refused.png` (also in the PPT) |

## Plan

**Mission in one sentence.** Let students order a snack for a pickup slot, so the canteen knows
exactly what to prepare and never sells more than it has.

**Decode table.**

| In the story | In our app | Kind |
|---|---|---|
| "a snack on the menu" | a row in `menu`: name, price, stock | Table |
| "a student orders early" | a row in `orders`, made on the Order page | Table + page |
| "pick up at a fixed time" | `pickup_slot`: 8 slots from 12:00 to 13:45 | Column |
| "the canteen sees what to prepare" | Orders by slot page, with "Still to prepare" | Page |
| "can't sell what isn't there" | quantity must be at most the stock | Rule |
| "a slot gets too crowded" | at most 10 orders in a slot each day | Rule |
| "how much to pay" | total = price × quantity | Rule |
| "the canteen manager" | a second kind of user, behind a PIN | User |

**Numbered steps for the risky action (placing an order).** This is `place_order()` in `app.py`.

1. Read name, item, quantity and slot. Bad input gives a friendly message.
2. `BEGIN IMMEDIATE`: take the write lock, so nobody else can order at this moment.
3. Read the item's price and stock from the database.
4. Quantity more than stock? Refuse ("sold out" or "only N left").
5. Slot already has 10 orders today? Refuse, and suggest the next free slot.
6. `total = price × quantity`, using the price from the database, not the form.
7. `UPDATE menu SET stock = stock - qty WHERE item_id = ? AND stock >= qty`
8. `INSERT` the order.
9. `COMMIT`: the new order and the lower stock are saved together.

Any refusal runs `ROLLBACK`, so stock and orders stay exactly as they were.

**Tables.** We started from the brief and changed two things, which are explained below.

```
menu   (item_id PK, name UNIQUE, price INTEGER, stock INTEGER CHECK >= 0)
orders (order_id PK, item_id -> menu, customer_name, quantity, total,
        pickup_slot, order_date, picked_up 0/1)
```

- **Added `order_date`.** Without it, a slot that filled up on Monday would still be full on Tuesday.
- **Price in whole rupees (`INTEGER`).** Money never gets float errors like 0.1 + 0.2.

**Pages.**

| Page | Address | Who |
|---|---|---|
| Home: choose who you are | `/` | Everyone |
| Order a snack | `/order` | Student |
| Receipt (the optional extra) | `/receipt/<order no>` | Student |
| Orders by slot, with "Still to prepare" and Mark picked up | `/slots` | Both |
| Menu: add, change, delete | `/manager/menu` | Manager |
| Summary | `/manager/summary` | Manager |

## Basic algorithm

| Input | Process | Output | Problems |
|---|---|---|---|
| Student name, menu item, quantity, pickup slot. Manager: name, price, stock, PIN | Check the input; check quantity ≤ stock; check the slot has fewer than 10 orders; total = price × quantity; save the order and lower the stock together | Order number and total (receipt); a clear refusal message; orders and "still to prepare" for a slot; summary | Two students want the last portion; a slot already has 10 orders; bad input ("abc", −1, empty); a refused order must change nothing |

## The rules and the "watch out" cases

| Rule | How the app makes sure |
|---|---|
| Quantity cannot be more than the stock | Checked inside the locked transaction; the `UPDATE` is guarded with `stock >= qty`; the table has `CHECK (stock >= 0)` |
| A pickup slot takes at most 10 orders | `COUNT(*)` of that day's orders for the slot, in the same transaction, before anything is saved |
| Total = price × quantity | Worked out on the server from the database price. A price sent by the browser is ignored |
| A refused order changes nothing | Both checks run before any write, and a refusal runs `ROLLBACK` |
| Two students click together for the last portion | `BEGIN IMMEDIATE`: the second order waits, then sees stock 0 and is refused |

## Summary page (SQL)

- Total sales: `SELECT COALESCE(SUM(total), 0) FROM orders`
- Best-selling item: most portions sold, using `SUM(quantity)` with `GROUP BY item_id`. If two items tie, both are shown.
- Average order: `AVG(total)`, and the number of orders: `COUNT(*)`
- Sales by item uses a `LEFT JOIN`, so an item nobody ordered shows 0 instead of disappearing.
- Today's orders per slot: `COUNT(*) ... GROUP BY pickup_slot`

## Tests

```bash
pip install pytest
python -m pytest -q      # 28 passed
```

The tests cover every rule, both "watch out" cases (including two threads ordering the last
portion at the same moment), six kinds of bad quantity, an empty name and a missing item,
manager-only pages, an empty summary, and the friendly error pages.

## Demo (the brief's demo moment)

`demo/Canteen_Preorder_Demo.mp4` is a 2-minute captioned video of the whole demo, recorded from
the running app. Screenshots of every step are in `demo/` too. To show it live:

1. Log in as manager (PIN 1234) and set **Paneer Roll** stock to **1**. Press Save.
2. Switch user and choose Student. Order 1 Paneer Roll as *Priya* to get the receipt.
3. Order 1 Paneer Roll as *Rahul*. It is refused: "Sorry, Paneer Roll is sold out."
4. Place 10 orders for the **13:00** slot. The 11th is refused, and the message suggests 13:15.
5. Open **Orders by slot** → 13:00 to see the 10/10 slot and "Still to prepare". Press Mark picked up.
6. As manager, open **Summary**.

## Questions the teacher may ask

- **Why `BEGIN IMMEDIATE`?** It takes the write lock at the start. Without it, two orders could
  both read "1 left" and both try to take it.
- **Why can't an ordered item be deleted?** Old orders still point to it. Set its stock to 0 to stop selling it.
- **What if there are no orders yet?** `COALESCE` turns the missing `SUM` into 0, and `AVG` of
  nothing is shown as 0, so the summary page still loads.
- **Why is the price not taken from the form?** Anyone can edit a web page before sending it. The
  database price is the only one we trust.
- **Why `debug=False`?** So a mistake shows our friendly error page instead of a crash screen.

## Files

```
app.py              the whole app: routes, rules, SQL
schema.sql          the two tables
templates/          one HTML page per screen
static/style.css    the look
test_app.py         28 automated tests
demo/               the demo video and screenshots
presentation/       the PPT
report/             the project report (Word)
```
