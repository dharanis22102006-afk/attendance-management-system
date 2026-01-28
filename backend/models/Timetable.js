const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema(
  {
    year: String,
    section: String,
    timetable: Object,
    staffId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staff",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Timetable", timetableSchema);
