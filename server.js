const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

/* JSON parser */
app.use(express.json());

/* Logger middleware (assignment requirement) */
app.use((req, res, next) => {
  console.log(
    `${req.method} ${req.originalUrl} - ${new Date().toLocaleString()}`
  );
  next();
});

/* Routes */
const bookRoutes = require("./routes/books");
app.use("/api/books", bookRoutes);

/* Test route */
app.get("/", (req, res) => {
  res.json({ message: "Online Bookstore Management API is running" });
});

/* Invalid route handler */
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

/* MongoDB connection */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

/* Start server */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
