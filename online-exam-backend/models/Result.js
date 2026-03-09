const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    examId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
      index: true
    },

    answers: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Question"
        },
        selected: { type: Number }
      }
    ],

    score: { type: Number, default: 0 },
    total: { type: Number, default: 0 },

    correct: { type: Number, default: 0 },
    wrong: { type: Number, default: 0 },
    unanswered: { type: Number, default: 0 },

    negativeDeduction: { type: Number, default: 0 },

    percentage: { type: Number, default: 0 },

    status: {
      type: String,
      enum: ["pass", "fail"],
      default: "fail"
    }
  },
  { timestamps: true }
);


resultSchema.index({ studentId: 1, examId: 1 }, { unique: true });

module.exports = mongoose.model("Result", resultSchema);