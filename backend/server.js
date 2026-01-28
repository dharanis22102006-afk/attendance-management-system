const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const staffRoutes = require("./routes/staffRoutes");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/staff", staffRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error(err));

app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});
