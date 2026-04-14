const db = require("../db");

exports.createOrder = async (req, res) => {
  try {
    const user_id = req.user.id;
    const shop_id = req.body.shop_id;

    if (!req.file) return res.json({ error: "PDF file required" });

    // create order
    const order = await db.query(
      "INSERT INTO orders (user_id, shop_id, status) VALUES($1,$2,'created') RETURNING *",
      [user_id, shop_id]
    );

    // save file info
    const file = await db.query(
      "INSERT INTO files (order_id, filename, storage_path) VALUES($1,$2,$3) RETURNING *",
      [order.rows[0].id, req.file.originalname, req.file.path]
    );

    res.json({ order: order.rows[0], file: file.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getMyOrders = async (req, res) => {
  try {
    const user_id = req.user.id;

    const orders = await db.query(
      "SELECT * FROM orders WHERE user_id=$1 ORDER BY id DESC",
      [user_id]
    );

    res.json({ orders: orders.rows });

  } catch (err) {
    res.json({ error: err });
  }
};
