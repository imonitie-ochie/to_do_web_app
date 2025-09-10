const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/database");
const userRoutes = require("./routes/userRoutes");
const todo_Routes = require("./routes/todo_Routes")
const cors = require("cors")

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

app.use(cors(
  {
    origin: 'http://localhost:5173', 
  methods: ['GET', 'POST', 'DELETE'], 
  allowedHeaders: ['Content-Type'],
  }
))


// Connect to MongoDB
connectDB();

// User routes
app.use("/user", userRoutes);
app.use("/todo",todo_Routes)

// Route
app.get("/", (req, res) => {
  res.send("melvin is back 😎");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});
