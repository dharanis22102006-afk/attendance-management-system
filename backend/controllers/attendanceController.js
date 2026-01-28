const Attendance = require("../models/Attendance");

/**
 * GET attendance by year & section (Staff view)
 * URL: /api/attendance?year=II nd Year&section=A
 */
const getAttendanceByYearSection = async (req, res) => {
  try {
    const { year, section } = req.query;

    if (!year || !section) {
      return res.status(400).json({
        message: "Year and Section are required",
      });
    }

    const records = await Attendance.find({ year, section })
      .sort({ registerNo: 1 });

    res.status(200).json(records);
  } catch (error) {
    console.error("Error fetching attendance:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getAttendanceByYearSection,
};
