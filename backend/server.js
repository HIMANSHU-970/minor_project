const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

console.log("TMDB KEY:", process.env.TMDB_API_KEY);

const app = express();

// DB
require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const todoRoutes = require("./routes/todoRoutes");
const habitRoutes = require("./routes/habitRoutes");
const tmdbRoutes = require("./routes/tmdbRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// ===============================
// TEST ROUTES
// ===============================

app.get("/", (req, res) => {
  res.send("🚀 Backend Server Running");
});

app.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Backend Working",
  });
});

// Uploads Folder
app.use("/uploads", express.static("uploads"));

// ===============================
// API ROUTES
// ===============================

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/tmdb", tmdbRoutes);

// ===============================
// SERVER START
// ===============================

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server Running: http://localhost:${PORT}`);
});