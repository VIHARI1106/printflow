const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

/******************************************************
 * USER REGISTRATION
 ******************************************************/
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate fields
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, password required" });
    }

    // Check if email already exists
    const check = await db.query(
      "SELECT id FROM users WHERE email=$1",
      [email]
    );

    if (check.rowCount > 0) {
      return res.status(400).json({ error: "Email already registered" });
    }

    // Hash password
    const hash = await bcrypt.hash(password, 10);

    // Insert user
    const result = await db.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email",
      [name, email, hash]
    );

    res.json({
      message: "User registered successfully",
      user: result.rows[0],
    });

  } catch (err) {
    console.log("Register Error:", err);
    res.status(500).json({ error: "Server error" });
  }
};


/******************************************************
 * USER LOGIN
 ******************************************************/
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate fields
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    // Fetch user
    const result = await db.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (result.rowCount === 0) {
      return res.status(400).json({ error: "No user found with this email" });
    }

    const user = result.rows[0];

    // Compare password
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(400).json({ error: "Incorrect password" });
    }

    // Create JWT token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    // Remove password_hash before sending user info
    delete user.password_hash;

    res.json({
      message: "Login successful",
      token,
      user,
    });

  } catch (err) {
    console.log("Login Error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
