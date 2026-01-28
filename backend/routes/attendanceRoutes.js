const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");

/* ======================================================
   📌 GET ATTENDANCE (Staff View)
   URL:
   /api/attendance?year=II nd Year&section=A&date=2026-01-27
====================================================== */
router.get("/", async (req, res) => {
  try {
    const { year, section, date } = req.query;

    if (!year || !section || !date) {
      return res.status(400).json({
        message: "year, section and date are required",
      });
    }

    // ✅ Correct date range handling
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const records = await Attendance.find({
      year,
      section,
      date: {
        $gte: startDate,
        $lte: endDate,
      },
    });

    res.status(200).json(records);
  } catch (error) {
    console.error("GET Attendance Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* ======================================================
   📌 POST ATTENDANCE (Save from Staff Dashboard)
====================================================== */
router.post("/", async (req, res) => {
  try {
    const { name, registerNo, year, section, date, periods } = req.body;

    if (!name || !registerNo || !year || !section || !date || !periods) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const attendance = new Attendance({
      name,
      registerNo,
      year,
      section,
      date: new Date(date), // correct
      periods,
    });

    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    console.error("POST Attendance Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* ======================================================
   📌 PUT ATTENDANCE (Edit Periods)
====================================================== */
router.get("/", async (req, res) => {
  try {
    const { search, year, section } = req.query;

    if (!search || !year || !section) {
      return res.status(400).json({
        message: "search, year and section are required",
      });
    }

    const records = await Attendance.find({
      year,
      section,
      $or: [
        { name: { $regex: search, $options: "i" } },
        { registerNo: { $regex: search, $options: "i" } },
      ],
    }).sort({ date: -1 }); // latest first

    res.status(200).json(records);
  } catch (error) {
    console.error("GET Attendance Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
