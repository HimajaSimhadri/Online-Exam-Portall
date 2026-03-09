const Exam = require("../models/Exam");
const ExamSettings = require("../models/ExamSettings");
const Question = require("../models/Question");
const Result = require("../models/Result");



exports.getExams = async (req, res) => {
  try {
    const exams = await Exam.find()
      .sort({ createdAt: -1 });

    res.json(exams);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};



exports.createExam = async (req, res) => {
  try {
    const { subject, totalQuestions } = req.body;

    if (!subject || !totalQuestions) {
      return res.status(400).json({
        message: "Subject and totalQuestions required"
      });
    }

    const exam = await Exam.create({
      subject,
      totalQuestions,
      createdBy: req.user._id
    });

    
    await ExamSettings.create({
      examId: exam._id
    });

    res.status(201).json(exam);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


exports.updateExam = async (req, res) => {
  try {
    const exam = await Exam.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!exam) {
      return res.status(404).json({
        message: "Exam not found"
      });
    }

    res.json(exam);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};



exports.deleteExam = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);

    if (!exam) {
      return res.status(404).json({
        message: "Exam not found"
      });
    }

    
    await Question.deleteMany({ examId: exam._id });
    await ExamSettings.deleteOne({ examId: exam._id });
    await Result.deleteMany({ examId: exam._id });

    await exam.deleteOne();

    res.json({ message: "Exam deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};