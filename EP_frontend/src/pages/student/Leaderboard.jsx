import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Leaderboard() {
  const nav = useNavigate();
  const { examId } = useParams();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          `http://localhost:5000/api/results/leaderboard/${examId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load leaderboard");
        }

        setResults(data);
      } catch {
        alert("Unable to load leaderboard");
      } finally {
        setLoading(false);
      }
    };

    if (examId) fetchLeaderboard();
  }, [examId]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Leaderboard...
      </div>
    );

  if (!results.length)
    return (
      <div className="min-h-screen flex items-center justify-center">
        No Results Available
      </div>
    );

  const top3 = results.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-6">
      <div className="max-w-5xl mx-auto space-y-10">

        <h1 className="text-3xl font-semibold text-center text-gray-900 dark:text-white">
          Leaderboard
        </h1>

        {/* PODIUM */}
        <div className="grid md:grid-cols-3 gap-6 text-center">

          {top3.map((r, index) => {
            const isFirst = index === 0;

            return (
              <div
                key={r.userId}
                className={`
                  bg-white dark:bg-gray-900
                  rounded-2xl
                  border
                  ${isFirst ? "border-yellow-400" : "border-gray-200 dark:border-gray-800"}
                  shadow-sm
                  p-6
                  space-y-3
                `}
              >
                <div className="text-4xl">
                  {index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉"}
                </div>

                <p className="font-semibold text-lg text-gray-900 dark:text-white">
                  {r.userName}
                </p>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {r.score} Marks
                </p>

                <p className="text-sm font-medium">
                  {r.percentage}%
                </p>
              </div>
            );
          })}

        </div>

        {/* TABLE */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">

          <table className="w-full text-center text-sm">

            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                <th className="p-4 font-semibold">Rank</th>
                <th>Name</th>
                <th>Score</th>
                <th>Percentage</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {results.map((r, i) => {
                const isCurrent = r.userId === currentUser?._id;

                return (
                  <tr
                    key={r.userId}
                    className={`${
                      isCurrent
                        ? "bg-blue-50 dark:bg-blue-900/40"
                        : ""
                    }`}
                  >
                    <td className="p-4 font-medium">#{i + 1}</td>

                    <td className="font-medium">
                      {r.userName}
                      {isCurrent && (
                        <span className="ml-2 text-xs text-blue-600 dark:text-blue-400">
                          (You)
                        </span>
                      )}
                    </td>

                    <td>{r.score}</td>
                    <td>{r.percentage}%</td>
                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>

        {/* BACK BUTTON */}
        <div className="text-center">
          <button
            onClick={() => nav(-1)}
            className="px-6 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition"
          >
            Go Back
          </button>
        </div>

      </div>
    </div>
  );
}