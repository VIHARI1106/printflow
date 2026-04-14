require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const authCtrl = require('./src/controllers/authController');
const orderCtrl = require('./src/controllers/orderController');
const authMiddleware = require('./src/middleware/auth');
const agentCtrl = require('./src/controllers/agentController');   // <-- NEW

const app = express();
app.use(cors());
app.use(express.json());

// ensure uploads folder exists
if (!fs.existsSync(process.env.UPLOAD_DIR)) {
    fs.mkdirSync(process.env.UPLOAD_DIR, { recursive: true });
}

// serve uploaded files so Python agent can download them
// This will allow URLs like:
// http://localhost:3000/src/uploads/<filename>
app.use('/src/uploads', express.static(path.join(__dirname, 'src', 'uploads')));

// multer setup for file uploads
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');

const storage = multer.diskStorage({
  destination: process.env.UPLOAD_DIR,
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + uuidv4() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// ----------------------------------------------
// USER AUTH ROUTES
// ----------------------------------------------
app.post('/api/auth/register', authCtrl.register);
app.post('/api/auth/login', authCtrl.login);

// ----------------------------------------------
// ORDER ROUTES
// ----------------------------------------------
app.post('/api/orders', authMiddleware, upload.single('file'), orderCtrl.createOrder);
app.get('/api/my-orders', authMiddleware, orderCtrl.getMyOrders);

// simulate payment (we will replace with real Razorpay later)
app.post('/api/orders/mark-paid', authMiddleware, async (req, res) => {
  try {
    const db = require('./src/db');
    const { order_id } = req.body;
    await db.query("UPDATE orders SET status='paid' WHERE id=$1", [order_id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ----------------------------------------------
// AGENT ROUTES (Python Printing Agent)
// ----------------------------------------------
app.post('/api/agent/register', agentCtrl.registerAgent);
app.post('/api/agent/get-job', agentCtrl.getJob);
app.post('/api/agent/job-complete', agentCtrl.jobComplete);

// ----------------------------------------------
// HEALTH CHECK
// ----------------------------------------------
app.get("/api/health", (req, res) => res.json({ ok: true }));

// ----------------------------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));
