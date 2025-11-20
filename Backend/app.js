const express = require("express");
const taskRoutes = require("./Routes/taskRoutes");
const cors = require("cors");

const app = express();
app.use(express.json());

app.use(cors());
// Middleware to log each request URL
app.use((req, res, next) => {
  console.log(`Requested for👋 ${req.url}`);
  next();
});

// route
app.use("/api/tasks", taskRoutes);

// 404 handler for unknown routes
app.use((req, res, next) => {
  const err = new Error(`Cannot find ${req.originalUrl} on this server`);
  err.statusCode = 404;
  err.isOperational = true;
  next(err);
});

// Global error handler
app.use((err, req, res, next) => {
  // defaults
  err.statusCode = err.statusCode || 500;
  err.status =
    err.status || (String(err.statusCode).startsWith("4") ? "fail" : "error");

  // Mongoose bad ObjectId
  if (err.name === "CastError") {
    err.statusCode = 400;
    err.message = `Invalid ${err.path}: ${err.value}`;
    err.isOperational = true;
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    err.statusCode = 400;
    const errors = Object.values(err.errors).map((el) => el.message);
    err.message = errors.join("; ");
    err.isOperational = true;
  }

  // Duplicate key
  if (err.code && err.code === 11000) {
    err.statusCode = 400;
    const dupField = Object.keys(err.keyValue).join(", ");
    err.message = `Duplicate field value: ${dupField}. Please use another value!`;
    err.isOperational = true;
  }

  // Send response
  if (process.env.NODE_ENV === "development") {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
      stack: err.stack,
      error: err,
    });
  }

  // production: send only operational messages
  if (err.isOperational) {
    return res
      .status(err.statusCode)
      .json({ status: err.status, message: err.message });
  }

  // unknown error
  console.error("ERROR 💥", err);
  res
    .status(500)
    .json({ status: "error", message: "Something went very wrong!" });
});

module.exports = app;
