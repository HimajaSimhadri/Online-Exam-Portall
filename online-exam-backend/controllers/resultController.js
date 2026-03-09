exports.submitExam = async (req, res) => {
  try {
    const { examId, answers } = req.body;
    const studentId = req.user._id;

    const settings = await ExamSettings.findOne({ examId });
    if (!settings || settings.status !== "published")
      return res.status(400).json({ message: "Exam not available" });

    if (settings.oneAttemptOnly) {
      const existing = await Result.findOne({ studentId, examId });
      if (existing)
        return res.status(400).json({ message: "Already attempted" });
    }

    const questions = await Question.find({ examId });

    let correct = 0,
      wrong = 0,
      unanswered = 0,
      negativeDeduction = 0;

    const formattedAnswers = [];

    for (const q of questions) {
      const selected = answers[q._id];

      if (selected === undefined || selected === null) {
        unanswered++;
      } else if (selected === q.correct) {
        correct++;
      } else {
        wrong++;
        if (settings.negativeMarking) {
          negativeDeduction +=
            q.marks * (settings.negativePercent / 100);
        }
      }

      formattedAnswers.push({
        questionId: q._id,
        selected: selected ?? null,
      });
    }

    const total = questions.reduce((sum, q) => sum + q.marks, 0);

    let score = correct;
    score -= negativeDeduction;
    if (score < 0) score = 0;

    const percentage =
      total > 0 ? Math.round((score / total) * 100) : 0;

    const status =
      percentage >= settings.passMark ? "pass" : "fail";

    const result = await Result.create({
      studentId,
      examId,
      answers: formattedAnswers,
      score,
      total,
      correct,
      wrong,
      unanswered,
      negativeDeduction,
      percentage,
      status,
    });

    
    const rank =
      (await Result.countDocuments({
        examId,
        $or: [
          { score: { $gt: score } },
          {
            score: score,
            percentage: { $gt: percentage },
          },
        ],
      })) + 1;

    const exam = await Exam.findById(examId);

    res.json({
      exam: exam.subject,
      score,
      total,
      correct,
      wrong,
      unanswered,
      negativeDeduction,
      percentage,
      passMark: settings.passMark,
      rank,
      createdAt: result.createdAt,
    });

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};