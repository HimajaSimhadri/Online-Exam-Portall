const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

const Exam = require("../models/Exam");
const ExamSettings = require("../models/ExamSettings");
const Result = require("../models/Result");
const Question = require("../models/Question");



router.get("/available", protect, async (req, res) => {
  try {
    const settings = await ExamSettings.find({ status: "published" })
      .populate("examId");

    const studentResults = await Result.find({
      studentId: req.user._id
    });

    const now = new Date();

    const exams = settings
      .filter(s => s.examId)
      .map(s => {
        const attemptedResult = studentResults.find(
          r => r.examId.toString() === s.examId._id.toString()
        );

        const expired =
          s.examId.endTime && now > s.examId.endTime;

        return {
          _id: s.examId._id,
          subject: s.examId.subject,
          totalQuestions: s.examId.totalQuestions,
          duration: s.duration,
          passMark: s.passMark,
          attempted: !!attemptedResult && s.oneAttemptOnly,
          expired: !!expired
        };
      });

    res.json(exams);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});




router.get("/:examId/config", protect, async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.examId);
    const settings = await ExamSettings.findOne({
      examId: req.params.examId
    });

    if (!exam || !settings)
      return res.status(404).json({ message: "Exam not found" });

    res.json({
      subject: exam.subject,
      duration: settings.duration,
      passMark: settings.passMark,
      negativeMarking: settings.negativeMarking,
      negativePercent: settings.negativePercent
    });

  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});




router.get("/:examId/questions", protect, async (req, res) => {
  try {
    const settings = await ExamSettings.findOne({
      examId: req.params.examId
    });

    if (!settings || settings.status !== "published")
      return res.status(403).json({ message: "Exam not available" });

    const exam = await Exam.findById(req.params.examId);

    if (exam.endTime && new Date() > exam.endTime)
      return res.status(403).json({ message: "Exam expired" });

    let questions = await Question.find({
      examId: req.params.examId
    });

    if (settings.shuffleQuestions) {
      questions = questions.sort(() => Math.random() - 0.5);
    }

    const formatted = questions.map(q => ({
      _id: q._id,
      question: q.question,
      options: q.options  
    }));

    res.json(formatted);

  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});



router.post("/:examId/submit", protect, async (req, res) => {
  try {
    const { answers = {} } = req.body;

    const exam = await Exam.findById(req.params.examId);
    const settings = await ExamSettings.findOne({
      examId: req.params.examId
    });

    if (!exam || !settings)
      return res.status(404).json({ message: "Exam not found" });

    if (settings.status !== "published")
      return res.status(403).json({ message: "Exam not active" });

    // 🔥 Expiry Check
    if (exam.endTime && new Date() > exam.endTime)
      return res.status(403).json({ message: "Exam expired" });

    // 🔥 One Attempt Enforcement
    if (settings.oneAttemptOnly) {
      const existing = await Result.findOne({
        studentId: req.user._id,
        examId: req.params.examId
      });

      if (existing)
        return res.status(400).json({ message: "Already attempted" });
    }

    const questions = await Question.find({
      examId: req.params.examId
    });

    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    let negativeDeduction = 0;

    const negativePercent = settings.negativeMarking
      ? settings.negativePercent / 100
      : 0;

    questions.forEach(q => {
      const selected = answers[q._id];

      if (selected === undefined) {
        unanswered++;
      } else if (selected === q.correct) {
        correct++;
      } else {
        wrong++;
        negativeDeduction += q.marks * negativePercent;
      }
    });

    const total = questions.reduce((sum, q) => sum + q.marks, 0);

    let score = correct - negativeDeduction;
    if (score < 0) score = 0;

    const percentage = total > 0
      ? Math.round((score / total) * 100)
      : 0;

    const status =
      percentage >= settings.passMark ? "pass" : "fail";

    // 🔥 Save answers properly
    const formattedAnswers = Object.keys(answers).map(qid => ({
      questionId: qid,
      selected: answers[qid]
    }));

    const result = await Result.create({
      studentId: req.user._id,
      examId: req.params.examId,
      answers: formattedAnswers,
      score,
      total,
      correct,
      wrong,
      unanswered,
      negativeDeduction,
      percentage,
      status
    });

    res.json(result);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});



router.get("/:examId/result", protect, async (req, res) => {
  try {
    const result = await Result.findOne({
      studentId: req.user._id,
      examId: req.params.examId
    });

    if (!result)
      return res.status(404).json({ message: "Result not found" });

    res.json(result);

  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});




router.get("/:examId/leaderboard", protect, async (req, res) => {
  try {
    const results = await Result.find({
      examId: req.params.examId
    })
      .populate("studentId", "name")
      .sort({
        score: -1,
        percentage: -1,
        negativeDeduction: 1
      });

    res.json(results);

  } catch {
    res.status(500).json({ message: "Server Error" });
  }
});




router.get("/", protect, adminOnly, async (req, res) => {
  const exams = await Exam.find();
  res.json(exams);
});

router.post("/", protect, adminOnly, async (req, res) => {
  const exam = await Exam.create({
    subject: req.body.subject,
    totalQuestions: req.body.totalQuestions,
    createdBy: req.user._id
  });

  await ExamSettings.create({
    examId: exam._id
  });

  res.json(exam);
});

router.put("/:id", protect, adminOnly, async (req, res) => {
  const exam = await Exam.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(exam);
});

router.delete("/:id", protect, adminOnly, async (req, res) => {
  await Exam.findByIdAndDelete(req.params.id);
  await ExamSettings.deleteOne({ examId: req.params.id });
  await Result.deleteMany({ examId: req.params.id });

  res.json({ message: "Exam deleted" });
});

module.exports = router;