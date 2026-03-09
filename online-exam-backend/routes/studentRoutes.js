const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getAvailableExams,
  getExamConfig,
  getExamQuestions,
  submitExam,
  getResult,
  getReview,
  getLeaderboard
} = require("../controllers/studentController");

/* ===================================================== */
/* ---------------- EXAMS ------------------------------ */
/* ===================================================== */

// Get all published exams available for student
router.get("/exams/available", protect, getAvailableExams);

// Get exam configuration (duration, passMark, negativeMarking)
router.get("/exams/:examId/config", protect, getExamConfig);

// Get safe questions (no correct answers)
router.get("/exams/:examId/questions", protect, getExamQuestions);


/* ===================================================== */
/* ---------------- RESULTS ---------------------------- */
/* ===================================================== */

// Submit exam answers
router.post("/exams/:examId/submit", protect, submitExam);

// Get student result for specific exam
router.get("/results/:examId", protect, getResult);

// Get review data (with correct answers)
router.get("/results/:examId/review", protect, getReview);


/* ===================================================== */
/* ---------------- LEADERBOARD ------------------------ */
/* ===================================================== */

router.get("/leaderboard/:examId", protect, getLeaderboard);

module.exports = router;