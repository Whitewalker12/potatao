-- Canteen Pre-order: database tables.
-- Run automatically by app.py the first time it starts (CREATE TABLE IF NOT EXISTS
-- means running it again does no harm).

-- One row per snack the canteen sells.
-- price is in whole rupees (an INTEGER), so money never has float rounding errors.
CREATE TABLE IF NOT EXISTS menu (
    item_id  INTEGER PRIMARY KEY AUTOINCREMENT,
    name     TEXT    NOT NULL UNIQUE COLLATE NOCASE,   -- "Samosa" and "samosa" count as the same item
    price    INTEGER NOT NULL CHECK (price > 0),
    stock    INTEGER NOT NULL CHECK (stock >= 0)       -- the database itself refuses a negative stock
);

-- One row per order a student places.
-- Change from the brief: we added order_date. Without it, a pickup slot that filled
-- up on Monday would still count as full on Tuesday.
CREATE TABLE IF NOT EXISTS orders (
    order_id       INTEGER PRIMARY KEY AUTOINCREMENT,
    item_id        INTEGER NOT NULL REFERENCES menu (item_id),
    customer_name  TEXT    NOT NULL,
    quantity       INTEGER NOT NULL CHECK (quantity > 0),
    total          INTEGER NOT NULL CHECK (total > 0),  -- price x quantity, worked out by the app
    pickup_slot    TEXT    NOT NULL,                     -- for example '12:30'
    order_date     TEXT    NOT NULL,                     -- for example '2026-12-02'
    picked_up      INTEGER NOT NULL DEFAULT 0 CHECK (picked_up IN (0, 1))
);

-- Makes "how many orders are in this slot today?" fast.
CREATE INDEX IF NOT EXISTS idx_orders_slot ON orders (order_date, pickup_slot);
