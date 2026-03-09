const mongoose = require("mongoose");

const examSchema = new mongoose.Schema({
  subject: { type: String, required: true },

  totalQuestions: { type: Number, required: true },

  
  startTime: { type: Date },
  endTime: { type: Date },

  createdBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  }

}, { timestamps: true });

module.exports = mongoose.model("Exam", examSchema);