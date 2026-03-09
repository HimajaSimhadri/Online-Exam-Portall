const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

const ExamSettings = require("../models/ExamSettings");
const Exam = require("../models/Exam");


router.get("/:examId", protect, async (req, res) => {
  try {
    const settings = await ExamSettings.findOne({
      examId: req.params.examId
    });

    if (!settings)
      return res.status(404).json({ message: "Settings not found" });

    if (
      req.user.role === "student" &&
      settings.status !== "published"
    ) {
      return res
        .status(403)
        .json({ message: "Exam not available" });
    }

    res.json(settings);

  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});


/* ===================================================== */
/* ---------------- CREATE / UPDATE SETTINGS ----------- */
/* ===================================================== */

router.post("/", protect, adminOnly, async (req, res) => {
  try {
    let {
      examId,
      duration,
      passMark,
      negativeMarking,
      negativePercent,
      oneAttemptOnly,
      shuffleQuestions,
      shuffleOptions,
      status
    } = req.body;

    // 🔥 Validate exam exists
    const examExists = await Exam.findById(examId);
    if (!examExists)
      return res.status(404).json({ message: "Exam not found" });

    // 🔥 Sanitize Inputs
    duration = Number(duration);
    passMark = Number(passMark);
    negativePercent = Number(negativePercent);

    if (!duration || duration <= 0)
      return res.status(400).json({ message: "Invalid duration" });

    if (passMark < 0 || passMark > 100)
      return res.status(400).json({ message: "Invalid pass mark" });

    if (negativeMarking) {
      if (negativePercent < 0 || negativePercent > 100)
        return res.status(400).json({ message: "Invalid negative percent" });
    } else {
      negativePercent = 0;
    }

    if (!["draft", "published"].includes(status))
      return res.status(400).json({ message: "Invalid status" });

    const updated = await ExamSettings.findOneAndUpdate(
      { examId },
      {
        duration,
        passMark,
        negativeMarking,
        negativePercent,
        oneAttemptOnly,
        shuffleQuestions,
        shuffleOptions,
        status
      },
      { new: true, upsert: true }
    );

    res.json(updated);

  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;