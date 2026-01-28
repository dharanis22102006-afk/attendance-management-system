const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  name: String,
  registerNo: String,
  year: String,
  section: String,
  date: {
    type: Date,
    required: true,
  },
  periods: [String],
});

module.exports = mongoose.model("Attendance", attendanceSchema);

