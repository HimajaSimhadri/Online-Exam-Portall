const Exam = require("../models/Exam");
const Question = require("../models/Question");
const ExamSettings = require("../models/ExamSettings");
const Result = require("../models/Result");


exports.getAvailableExams = async (req, res) => {
  try {
    const settings = await ExamSettings.find({ status: "published" })
      .populate("examId");

    const exams = await Promise.all(
      settings.map(async (s) => {
        if (!s.examId) return null;

        const attempted = await Result.findOne({
          studentId: req.user._id,
          examId: s.examId._id
        });

        return {
          _id: s.examId._id,
          subject: s.examId.subject,
          totalQuestions: s.examId.totalQuestions,
          duration: s.duration,
          passMark: s.passMark,
          attempted: !!attempted
        };
      })
    );

    res.json(exams.filter(Boolean));

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};



exports.getExamConfig = async (req, res) => {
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

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};



exports.getExamQuestions = async (req, res) => {
  try {
    const settings = await ExamSettings.findOne({
      examId: req.params.examId
    });

    if (!settings || settings.status !== "published")
      return res.status(403).json({ message: "Exam not available" });

    const questions = await Question.find({
      examId: req.params.examId
    });

    const safeQuestions = questions.map(q => ({
      _id: q._id,
      question: q.question,
      options: q.options,
      marks: q.marks
    }));

    res.json(safeQuestions);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


exports.submitExam = require("./resultController").submitExam;


exports.getResult = async (req, res) => {
  try {
    const result = await Result.findOne({
      studentId: req.user._id,
      examId: req.params.examId
    });

    if (!result)
      return res.status(404).json({ message: "Result not found" });

    res.json(result);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};



exports.getReview = async (req, res) => {
  try {
    const result = await Result.findOne({
      studentId: req.user._id,
      examId: req.params.examId
    });

    if (!result)
      return res.status(404).json({ message: "Result not found" });

    const questions = await Question.find({
      examId: req.params.examId
    });

    const review = questions.map(q => {
      const answerObj = result.answers.find(
        a => a.questionId.toString() === q._id.toString()
      );

      return {
        question: q.question,
        options: q.options,
        correct: q.correct,
        selected: answerObj?.selected ?? null
      };
    });

    res.json(review);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};



exports.getLeaderboard = async (req, res) => {
  try {
    const results = await Result.find({
      examId: req.params.examId
    })
      .populate("studentId", "name")
      .sort({ score: -1 });

    const leaderboard = results.map((r, index) => ({
      rank: index + 1,
      name: r.studentId.name,
      score: r.score,
      percentage: r.percentage
    }));

    res.json(leaderboard);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};