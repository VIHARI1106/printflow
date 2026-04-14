const db = require("../db");
const jwt = require("jsonwebtoken");
require("dotenv").config();

/**************************************
 * AGENT REGISTRATION
 * Agent sends: { shop_id, device_name }
 * Backend returns: { token }
 **************************************/
exports.registerAgent = async (req, res) => {
  try {
    const { shop_id, device_name } = req.body;

    if (!shop_id || !device_name) {
      return res.status(400).json({ error: "shop_id and device_name required" });
    }

    // Generate a permanent token for the agent
    const token = jwt.sign(
      { shop_id, device_name },
      process.env.JWT_SECRET,
      { expiresIn: "365d" }
    );

    return res.json({ token });
  } catch (err) {
    console.log("Register Agent Error:", err);
    res.status(500).json({ error: "Server error" });
  }
};


/**************************************
 * AGENT GETS NEXT PRINT JOB
 * Agent sends: { token }
 * Backend returns: { job: {order_id, filename, file_url} }
 **************************************/
exports.getJob = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) return res.json({ job: null });

    // identify agent
    const agent = jwt.verify(token, process.env.JWT_SECRET);
    const shop_id = agent.shop_id;

    // get oldest PAID order for this shop
    const orderResult = await db.query(
      "SELECT * FROM orders WHERE shop_id=$1 AND status='paid' ORDER BY id ASC LIMIT 1",
      [shop_id]
    );

    if (orderResult.rowCount === 0) {
      return res.json({ job: null });
    }

    const order = orderResult.rows[0];

    // get file for order
    const fileRes = await db.query(
      "SELECT * FROM files WHERE order_id=$1 LIMIT 1",
      [order.id]
    );

    const file = fileRes.rows[0];

    // build file URL (static serve)
    const file_url = `${req.protocol}://${req.get("host")}/${file.storage_path.replace(/\\/g, "/")}`;

    return res.json({
      job: {
        order_id: order.id,
        filename: file.filename,
        file_url: file_url
      }
    });
  } catch (err) {
    console.log("Get Job Error:", err);
    return res.json({ job: null });
  }
};


/**************************************
 * AGENT MARKS JOB COMPLETE
 * Agent sends: { token, order_id }
 **************************************/
exports.jobComplete = async (req, res) => {
  try {
    const { token, order_id } = req.body;

    if (!token || !order_id) {
      return res.status(400).json({ error: "token and order_id required" });
    }

    jwt.verify(token, process.env.JWT_SECRET);

    await db.query(
      "UPDATE orders SET status='completed' WHERE id=$1",
      [order_id]
    );

    return res.json({ success: true });
  } catch (err) {
    console.log("Job Complete Error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
