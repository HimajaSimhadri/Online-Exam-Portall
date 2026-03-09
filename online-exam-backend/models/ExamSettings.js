const mongoose = require("mongoose");

const examSettingsSchema = new mongoose.Schema({
  examId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Exam", 
    required: true 
  },

  duration: { type: Number, default: 60 },
  passMark: { type: Number, default: 40 },

  negativeMarking: { type: Boolean, default: false },
  negativePercent: { type: Number, default: 0 },

  oneAttemptOnly: { type: Boolean, default: true },

  shuffleQuestions: { type: Boolean, default: true },
  shuffleOptions: { type: Boolean, default: true },

  status: { 
    type: String, 
    enum: ["draft", "published"], 
    default: "draft" 
  }

}, { timestamps: true });

module.exports = mongoose.model("ExamSettings", examSettingsSchema);