const Question = require("../models/Question");
const ExamSettings = require("../models/ExamSettings");



exports.getQuestions = async (req, res) => {
  try {
    const { examId } = req.params;

    const questions = await Question.find({ examId });

    if (!questions.length) {
      return res.status(404).json({
        message: "No questions found"
      });
    }

    
    if (req.user.role === "admin") {
      return res.json(questions);
    }

   
    const settings = await ExamSettings.findOne({ examId });

    if (!settings || settings.status !== "published") {
      return res.status(403).json({
        message: "Exam not available"
      });
    }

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


exports.createQuestion = async (req, res) => {
  try {
    const { examId, question, options, correct } = req.body;

    if (!examId || !question || !options || correct === undefined) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    const newQuestion = await Question.create(req.body);

    res.status(201).json(newQuestion);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


exports.updateQuestion = async (req, res) => {
  try {
    const updated = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Question not found"
      });
    }

    res.json(updated);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};



exports.deleteQuestion = async (req, res) => {
  try {
    const deleted = await Question.findByIdAndDelete(
      req.params.id
    );

    if (!deleted) {
      return res.status(404).json({
        message: "Question not found"
      });
    }

    res.json({ message: "Question deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};