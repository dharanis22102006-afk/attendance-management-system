const express = require("express");
const router = express.Router();
const Timetable = require("./models/Timetable");

/* ===========================
   SAVE TIMETABLE
   POST /api/timetable
=========================== */
router.post("/", async (req, res) => {
  try {
    const { year, section, timetable, staffId } = req.body;

    if (!year || !section || !timetable || !staffId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const saved = new Timetable({
      year,
      section,
      timetable,
      staffId,
    });

    await saved.save();

    res.status(201).json({
      message: "Timetable saved successfully",
    });
  } catch (err) {
    console.error("Timetable save error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
