// server.js
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Create MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

// Signup endpoint (Hashing password before storing)
app.post('/signup', (req, res) => {
  const { fullName, email, username, password } = req.body;

  if (!fullName || !email || !username || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      return res.status(500).json({ message: "Error hashing password" });
    }

    const query = "INSERT INTO users (fullName, email, username, password) VALUES (?, ?, ?, ?)";
    db.query(query, [fullName, email, username, hashedPassword], (err, result) => {
      if (err) {
        console.error("DB error:", err);
        return res.status(500).json({ message: "Registration failed", error: err });
      }
      return res.status(200).send("Registration successful");
    });
  });
});

// Login endpoint (Password comparison with hashed password)
app.post('/login', (req, res) => {
  const { identifier, password } = req.body;

  if (!identifier || !password) {
    return res.status(400).json({ message: "Both fields are required" });
  }

  const query = "SELECT * FROM users WHERE email = ? OR username = ?";
  db.query(query, [identifier, identifier], (err, result) => {
    if (err) {
      console.log("DB error:", err);
      return res.status(500).json({ message: "Database error", error: err });
    }

    if (result.length === 0) {
      console.log("User not found for identifier:", identifier);
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const user = result[0];
    console.log("User found:", user);

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        console.log("Error comparing passwords:", err);
        return res.status(500).json({ message: "Error comparing passwords" });
      }

      if (!isMatch) {
        console.log("Password mismatch for user:", identifier);
        console.log("Entered password:", password);
        console.log("Hashed password in DB:", user.password);
        return res.status(400).json({ message: "Invalid credentials" });
      }

      console.log("Login successful for user:", identifier);
      return res.status(200).json({ message: "Login successful", user: user });
    });
  });
});



// Connect to the database
db.connect(err => {
  if (err) throw err;
  console.log("Connected to MySQL");
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server started on port ${process.env.PORT}`);
});
