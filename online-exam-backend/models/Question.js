const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  examId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Exam", 
    required: true 
  },

  question: { type: String, required: true },

  options: { 
    type: [String], 
    required: true 
  },

  correct: { 
    type: Number, 
    required: true 
  },

  marks: { 
    type: Number, 
    default: 1 
  }

}, { timestamps: true });

module.exports = mongoose.model("Question", questionSchema);