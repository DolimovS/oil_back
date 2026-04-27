require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

/* ---------------- BOT ---------------- */
if (process.env.ENABLE_BOT === "true") {
  require('./src/bot');
}

/* ---------------- MIDDLEWARE ---------------- */
app.options("*", require("./src/middleware/cors"));
// app.use(require("./src/middleware/cors"));
app.use(express.json());

/* ---------------- ROUTES ---------------- */
app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/cars", require("./src/routes/car"));
app.use("/api/oil", require("./src/routes/oil"));

/* ---------------- HEALTH ---------------- */
app.get("/", (req, res) => {
  res.send("🚗 OilTrack API is running...");
});

/* ---------------- ERROR ---------------- */
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.message);
  res.status(500).json({
    msg: "Server error",
    error: err.message
  });
});

/* ---------------- START ---------------- */
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on ${PORT}`);
    });

  } catch (err) {
    console.error("❌ DB error:", err.message);
    process.exit(1);
  }
};

startServer();