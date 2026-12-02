
const express = require("express");

const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// API welcome route.
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Osumare Task Management API is running.",
  });
});

// Task management routes.
app.use("/tasks", taskRoutes);

// Handle unknown routes.
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

// Centralized error-handling middleware.
// This must be registered after routes and other middleware.
app.use(errorHandler);

module.exports = app;
