const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

const Question = require("../models/Question");
const ExamSettings = require("../models/ExamSettings");
const Exam = require("../models/Exam");

/* ===================================================== */
/* ---------- GET QUESTIONS BY EXAM -------------------- */
/* ===================================================== */

router.get("/:examId", protect, async (req, res) => {
  try {
    const questions = await Question.find({
      examId: req.params.examId
    }).lean();

    if (req.user.role === "admin") {
      return res.json(questions);
    }

    const settings = await ExamSettings.findOne({
      examId: req.params.examId
    });

    const exam = await Exam.findById(req.params.examId);

    if (!settings || settings.status !== "published") {
      return res.status(403).json({ message: "Exam not available" });
    }

    // 🔥 Expiry check
    if (exam?.endTime && new Date() > exam.endTime) {
      return res.status(403).json({ message: "Exam expired" });
    }

    let processedQuestions = [...questions];

    // Shuffle questions only (safe)
    if (settings.shuffleQuestions) {
      processedQuestions = processedQuestions.sort(
        () => Math.random() - 0.5
      );
    }

    const safeQuestions = processedQuestions.map(q => ({
      _id: q._id,
      question: q.question,
      options: q.options, // ⚠ DO NOT shuffle options here
      marks: q.marks
    }));

    res.json(safeQuestions);

  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});


/* ===================================================== */
/* ---------- ADD QUESTION (Admin) --------------------- */
/* ===================================================== */

router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { examId, question, options, correct, marks } = req.body;

    if (!examId || !question || !options)
      return res.status(400).json({ message: "Missing fields" });

    if (!Array.isArray(options) || options.length < 2)
      return res.status(400).json({ message: "Invalid options" });

    if (correct < 0 || correct >= options.length)
      return res.status(400).json({ message: "Invalid correct index" });

    if (marks <= 0)
      return res.status(400).json({ message: "Invalid marks" });

    const newQuestion = await Question.create({
      examId,
      question,
      options,
      correct,
      marks
    });

    res.json(newQuestion);

  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});


/* ===================================================== */
/* ---------- UPDATE QUESTION (Admin) ------------------ */
/* ===================================================== */

router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { options, correct, marks } = req.body;

    if (options && (!Array.isArray(options) || options.length < 2))
      return res.status(400).json({ message: "Invalid options" });

    if (options && (correct < 0 || correct >= options.length))
      return res.status(400).json({ message: "Invalid correct index" });

    if (marks && marks <= 0)
      return res.status(400).json({ message: "Invalid marks" });

    const updated = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});


/* ===================================================== */
/* ---------- DELETE QUESTION (Admin) ------------------ */
/* ===================================================== */

router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: "Question deleted" });
  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;