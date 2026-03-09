import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Result() {
  const nav = useNavigate();
  const { examId } = useParams();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!examId) return;

    const fetchResult = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/results/${examId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.status === 401) {
          nav("/");
          return;
        }

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load result");
        }

        setResult(data);
      } catch (err) {
        alert(err.message || "Unable to load result");
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [examId, token, nav]);

  if (!examId)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Invalid Exam
      </div>
    );

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Result...
      </div>
    );

  if (!result)
    return (
      <div className="min-h-screen flex items-center justify-center">
        No Result Found
      </div>
    );

  const {
    exam,
    score = 0,
    total = 0,
    correct = 0,
    wrong = 0,
    unanswered = 0,
    negativeDeduction = 0,
    percentage = 0,
    passMark = 40,
    rank = 0,
    createdAt,
  } = result;

  const safePercentage =
    total > 0
      ? Math.max(0, Math.min(100, percentage))
      : 0;

  const passed = safePercentage >= passMark;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">

      <div className="w-full max-w-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm space-y-6 text-center">

        <div className="text-5xl">
          {passed ? "🏆" : "📘"}
        </div>

        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Exam Result
        </h1>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          {exam}
        </p>

        <div
          className={`mx-auto w-28 h-28 rounded-full flex items-center justify-center text-2xl font-semibold
          ${
            passed
              ? "bg-green-600 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {safePercentage}%
        </div>

        <span
          className={`inline-block px-5 py-1 text-xs font-semibold rounded-full
          ${
            passed
              ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
              : "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
          }`}
        >
          {passed ? "PASSED" : "FAILED"}
        </span>

        {rank > 0 && (
          <div className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300 p-4 rounded-xl text-sm">
            <p>Your Rank</p>
            <p className="text-lg font-semibold">#{rank}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 text-sm mt-4">

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
            <p className="text-gray-500 dark:text-gray-400">Score</p>
            <p className="font-semibold text-lg">
              {score.toFixed(2)} / {total}
            </p>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-xl">
            <p className="text-gray-500 dark:text-gray-400">Pass Mark</p>
            <p className="font-semibold text-lg">{passMark}%</p>
          </div>

          <div className="bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300 p-4 rounded-xl">
            <p>Correct</p>
            <p className="font-semibold text-lg">{correct}</p>
          </div>

          <div className="bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300 p-4 rounded-xl">
            <p>Wrong</p>
            <p className="font-semibold text-lg">{wrong}</p>
          </div>

          <div className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-800 dark:text-yellow-300 p-4 rounded-xl col-span-2">
            <p>Unanswered</p>
            <p className="font-semibold text-lg">{unanswered}</p>
          </div>

          {negativeDeduction > 0 && (
            <div className="bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 p-4 rounded-xl col-span-2">
              <p>Negative Deduction</p>
              <p className="font-semibold text-lg">
                -{negativeDeduction.toFixed(2)}
              </p>
            </div>
          )}

        </div>

        {createdAt && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
            Attempted on{" "}
            {new Date(createdAt).toLocaleString()}
          </p>
        )}

        <div className="flex gap-3 justify-center flex-wrap mt-6">

          <button
            onClick={() => nav("/student")}
            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition"
          >
            Dashboard
          </button>

          <button
            onClick={() => nav(`/leaderboard/${examId}`)}
            className="px-5 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            Leaderboard
          </button>

        </div>

      </div>
    </div>
  );
}