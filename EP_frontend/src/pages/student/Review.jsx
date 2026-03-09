import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Review() {
  const nav = useNavigate();
  const { examId } = useParams();

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!examId) return;

    const fetchReview = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          `http://localhost:5000/api/exams/${examId}/review`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const result = await res.json();

        if (!res.ok) {
          throw new Error(result.message || "Failed to load review");
        }

        setQuestions(result);
      } catch (err) {
        alert(err.message || "Unable to load review");
      } finally {
        setLoading(false);
      }
    };

    fetchReview();
  }, [examId]);

  if (!examId)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Invalid Exam
      </div>
    );

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Review...
      </div>
    );

  if (!questions.length)
    return (
      <div className="min-h-screen flex items-center justify-center">
        No Review Data Available
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-10">

      <div className="max-w-4xl mx-auto space-y-8">

        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Exam Review
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Detailed breakdown of your answers
          </p>
        </div>

        {questions.map((q, index) => {
          const selected = q.selected;
          const correct = q.correct;

          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm space-y-4"
            >
              <p className="font-medium text-gray-900 dark:text-white">
                Q{index + 1}. {q.question}
              </p>

              <div className="space-y-2">

                {q.options.map((opt, i) => {
                  const isCorrect = i === correct;
                  const isSelected = selected === i;
                  const isWrongSelected =
                    isSelected && selected !== correct;

                  let style =
                    "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200";

                  if (isCorrect)
                    style =
                      "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300 border border-green-500";

                  if (isWrongSelected)
                    style =
                      "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300 border border-red-500";

                  return (
                    <div
                      key={i}
                      className={`p-3 rounded-xl text-sm ${style}`}
                    >
                      {opt}
                      {isCorrect && (
                        <span className="ml-2 text-xs font-semibold">
                          ✔ Correct
                        </span>
                      )}
                      {isWrongSelected && (
                        <span className="ml-2 text-xs font-semibold">
                          ✖ Your Answer
                        </span>
                      )}
                    </div>
                  );
                })}

              </div>

              {selected === null && (
                <p className="text-yellow-600 dark:text-yellow-400 text-xs font-medium">
                  Not Answered
                </p>
              )}

            </div>
          );
        })}

        <div className="text-center pt-6">
          <button
            onClick={() => nav("/student")}
            className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition"
          >
            Back to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
}