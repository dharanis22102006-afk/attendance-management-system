const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema(
  {
    year: {
      type: String,
      required: true,
    },
    section: {
      type: String,
      required: true,
    },
    timetable: {
      type: Object, // stores day-wise periods
      required: true,
    },
    staffId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staff",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Timetable", timetableSchema);
