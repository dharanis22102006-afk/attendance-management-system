const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const staffRoutes = require("./routes/staffRoutes");
const timetableRoutes = require("./routes/timetableRoutes");

const app = express();

/* ===== MIDDLEWARE ===== */
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json()); // ✅ ONLY ONCE

/* ===== ROUTES ===== */
app.use("/api/staff", staffRoutes);
app.use("/api/timetable", timetableRoutes);

/* ===== DATABASE ===== */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

/* ===== SERVER ===== */
app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
