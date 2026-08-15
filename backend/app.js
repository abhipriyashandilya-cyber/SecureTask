const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

// Load environment variables
dotenv.config();

const app = express();

// Connect MongoDB
connectDB();

// Parse JSON request body
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "SecureTask API is running"
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Start server
const PORT = process.env.PORT || 5000;

module.exports = app;