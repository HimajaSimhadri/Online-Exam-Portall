const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");
const {
  generateResultExcel,
  generateAdminResultsExcel,
} = require("../services/excelService");

const Result = require("../models/Result");
const Exam = require("../models/Exam");
const Question = require("../models/Question");
const User = require("../models/User");

console.log("Result Routes Loaded");

/* ===================================================== */
/* ---------------- ADMIN DASHBOARD STATS -------------- */
/* ===================================================== */

router.get("/stats", protect, adminOnly, async (req, res) => {
  try {
    const [questions, exams, students, pass, fail] = await Promise.all([
      Question.countDocuments(),
      Exam.countDocuments(),
      User.countDocuments({ role: "student" }),
      Result.countDocuments({ status: "pass" }),
      Result.countDocuments({ status: "fail" }),
    ]);

    res.json({ questions, exams, students, pass, fail });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

/* ===================================================== */
/* ---------------- ADMIN ALL RESULTS ------------------ */
/* ===================================================== */

router.get("/admin/all", protect, adminOnly, async (req, res) => {
  try {
    const results = await Result.find()
      .populate("studentId", "name email")
      .populate("examId", "subject passMark")
      .sort({ createdAt: -1 });

    res.json(results);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

/* ===================================================== */
/* ---------------- ADMIN DOWNLOAD ALL EXCEL ----------- */
/* ===================================================== */

router.get("/admin/excel", protect, adminOnly, async (req, res) => {
  try {
    const results = await Result.find()
      .populate("studentId", "name email")
      .populate("examId", "subject")
      .sort({ createdAt: -1 });

    const workbook = await generateAdminResultsExcel(results);

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=All_Student_Results.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    res.status(500).json({ message: "Excel generation failed" });
  }
});

/* ===================================================== */
/* ---------------- GET LATEST RESULT ------------------ */
/* ===================================================== */

router.get("/latest", protect, async (req, res) => {
  try {
    const latestResult = await Result.findOne({
      studentId: req.user._id,
    })
      .sort({ createdAt: -1 })
      .populate("examId", "subject passMark");

    if (!latestResult) return res.json(null);

    res.json(latestResult);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

/* ===================================================== */
/* ---------------- LEADERBOARD ------------------------ */
/* ===================================================== */

router.get("/leaderboard/:examId", protect, async (req, res) => {
  try {
    const results = await Result.find({ examId: req.params.examId })
      .populate("studentId", "name")
      .sort({
        score: -1,
        percentage: -1,
        negativeDeduction: 1,
      });

    const leaderboard = results.map((r, index) => ({
      rank: index + 1,
      userId: r.studentId?._id,
      userName: r.studentId?.name,
      score: r.score,
      percentage: r.percentage,
    }));

    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

/* ===================================================== */
/* ---------------- DOWNLOAD RESULT EXCEL -------------- */
/* ===================================================== */

router.get("/exam/:examId/excel", protect, async (req, res) => {
  try {
    const result = await Result.findOne({
      studentId: req.user._id,
      examId: req.params.examId,
    }).populate("examId", "subject");

    if (!result)
      return res.status(404).json({ message: "Result not found" });

    const workbook = await generateResultExcel({
      result,
      student: req.user,
    });

    const safeFileName = `result-${result.examId.subject.replace(
      /\s+/g,
      "_"
    )}.xlsx`;

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=${safeFileName}`
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

/* ===================================================== */
/* ---------------- GET RESULT BY EXAM ID -------------- */
/* ===================================================== */
/* 🔥 THIS IS THE ROUTE YOU WERE MISSING */

router.get("/:examId", protect, async (req, res) => {
  try {
    const result = await Result.findOne({
      studentId: req.user._id,
      examId: req.params.examId,
    }).populate("examId", "subject passMark");

    if (!result)
      return res.status(404).json({ message: "Result not found" });

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;