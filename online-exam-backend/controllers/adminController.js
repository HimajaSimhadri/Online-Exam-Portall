import Exam from "../models/Exam.js";
import Question from "../models/Question.js";
import User from "../models/User.js";
import Result from "../models/Result.js";

export const getStats = async (req, res) => {
  try {
    const exams = await Exam.countDocuments();
    const questions = await Question.countDocuments();
    const students = await User.countDocuments({ role: "student" });

    const pass = await Result.countDocuments({ status: "pass" });
    const fail = await Result.countDocuments({ status: "fail" });

    res.json({
      exams,
      questions,
      students,
      pass,
      fail
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};