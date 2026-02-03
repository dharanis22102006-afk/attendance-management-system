const express = require("express");
const router = express.Router();
const Timetable = require("../models/Timetable");

/* =========================
   SAVE / UPDATE TIMETABLE
   POST /api/timetable
========================= */
router.post("/", async (req, res) => {
  try {
    const { year, section, timetable, staffId } = req.body;

    if (!year || !section || !timetable || !staffId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if timetable already exists
    const existing = await Timetable.findOne({ year, section });

    if (existing) {
      existing.timetable = timetable;
      existing.staffId = staffId;
      await existing.save();

      return res.status(200).json({
        message: "Timetable updated successfully",
      });
    }

    // Create new timetable
    const newTimetable = new Timetable({
      year,
      section,
      timetable,
      staffId,
    });

    await newTimetable.save();

    res.status(201).json({
      message: "Timetable saved successfully",
    });
  } catch (error) {
    console.error("Timetable Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
