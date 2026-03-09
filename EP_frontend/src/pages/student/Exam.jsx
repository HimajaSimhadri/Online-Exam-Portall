import { useState, useEffect } from "react";
import Timer from "../../components/Timer";
import { useNavigate, useParams } from "react-router-dom";

export default function Exam() {
  const nav = useNavigate();
  const { examId } = useParams();

  const examName = "Exam";

  const [questions, setQuestions] = useState([]);
  const [examConfig, setExamConfig] = useState(null);
  const [duration, setDuration] = useState(60);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!examId) return;

    const loadExam = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          `http://localhost:5000/api/exams/${examId}/config`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (!res.ok) throw new Error("Failed to load config");

        const examData = await res.json();
        setExamConfig(examData);
        setDuration((examData.duration || 60) * 60);

        const qRes = await fetch(
          `http://localhost:5000/api/exams/${examId}/questions`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (!qRes.ok) throw new Error("Failed to load questions");

        const questionData = await qRes.json();

        setQuestions(questionData);
        setFlags(Array(questionData.length).fill(false));
      } catch (err) {
        alert(err.message || "Failed to load exam");
      } finally {
        setLoading(false);
      }
    };

    loadExam();
  }, [examId]);

  const saveAnswer = (questionId, optIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optIndex,
    }));
  };

  const toggleFlag = () => {
    const updated = [...flags];
    updated[index] = !updated[index];
    setFlags(updated);
  };

  const next = () => {
    if (index < questions.length - 1) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  const finishExam = async () => {
    if (!window.confirm("Submit exam?")) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:5000/api/exams/${examId}/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ examId, answers }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Submission failed");

      nav(`/results/${examId}`);
    } catch (err) {
      alert(err.message || "Failed to submit exam");
    }
  };

  if (!examId)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Invalid Exam
      </div>
    );

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Exam...
      </div>
    );

  if (!questions.length)
    return (
      <div className="min-h-screen flex items-center justify-center">
        No Questions Available
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex gap-8 p-6">

      <div className="flex-1 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-8">

        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            {examConfig?.subject || examName}
          </h1>

          <Timer duration={duration} onFinish={finishExam} />
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Answered: {Object.keys(answers).length} / {questions.length}
        </p>

        <h2 className="mt-6 text-sm font-medium text-gray-500 dark:text-gray-400">
          Question {index + 1} of {questions.length}
        </h2>

        <p className="mt-3 text-lg font-medium text-gray-900 dark:text-white">
          {questions[index].question}
        </p>

        <div className="mt-6 space-y-3">
          {questions[index].options.map((o, i) => (
            <button
              key={i}
              onClick={() => saveAnswer(questions[index]._id, i)}
              className={`w-full p-4 rounded-xl border text-left transition
                ${
                  answers[questions[index]._id] === i
                    ? "bg-green-100 dark:bg-green-900/40 border-green-500"
                    : "bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
            >
              {o}
            </button>
          ))}
        </div>

        {/* ✅ UPDATED BUTTON SECTION */}
        <div className="flex justify-between items-center mt-8">

          <div className="flex gap-3">
            <button
              onClick={prev}
              className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              Prev
            </button>

            <button
              onClick={next}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition"
            >
              Next
            </button>

            <button
              onClick={toggleFlag}
              className="px-4 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-medium transition"
            >
              {flags[index] ? "Unflag" : "Flag"}
            </button>
          </div>

          <button
            onClick={finishExam}
            className="px-6 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-semibold shadow-sm transition"
          >
            Submit Exam
          </button>

        </div>
      </div>

      <div className="w-64 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-6">

        <h3 className="text-center font-semibold mb-4 text-gray-900 dark:text-white">
          Question Palette
        </h3>

        <div className="grid grid-cols-5 gap-3">
          {questions.map((q, i) => {
            let style = "bg-gray-300 dark:bg-gray-700 text-black dark:text-white";

            if (flags[i]) style = "bg-yellow-500 text-black";
            else if (answers[q._id] !== undefined)
              style = "bg-green-600 text-white";

            return (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-10 h-10 rounded-lg text-sm font-semibold ${style}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}