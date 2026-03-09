import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Card from "../../components/Card";
import Skeleton from "../../components/Skeleton";
import toast from "react-hot-toast";

export default function Dashboard() {
  const nav = useNavigate();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const loadExams = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/exams/available",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!res.ok) throw new Error();

        const data = await res.json();
        setExams(data);
      } catch {
        toast.error("Failed to load exams");
      } finally {
        setLoading(false);
      }
    };

    loadExams();
  }, [token]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-10">

      <div>
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white">
          Welcome, {user?.name || "Student"}{" "}
          <span className="inline-block animate-bounce">👋</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
          Available Exams: {exams.length}
        </p>
      </div>

      {loading ? (
        <Skeleton variant="card" rows={3} />
      ) : exams.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 p-10 rounded-2xl border border-gray-200 dark:border-gray-800 text-center shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            No Exams Available
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
            Please check back later.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {exams.map((exam) => {
            const attempted = exam.attempted;
            const expired = exam.expired;

            const getBadge = () => {
              if (expired)
                return "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400";
              if (attempted)
                return "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/40 dark:text-yellow-400";
              return "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400";
            };

            const getBadgeText = () => {
              if (expired) return "Expired";
              if (attempted) return "Attempted";
              return "Available";
            };

            return (
              <Card
                key={exam._id}
                title={exam.subject}
                className="space-y-4"
              >
                <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                  <p>Questions: {exam.totalQuestions}</p>
                  <p>Duration: {exam.duration} mins</p>
                  <p>Pass Mark: {exam.passMark}%</p>
                </div>

                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getBadge()}`}
                >
                  {getBadgeText()}
                </span>

                <div className="flex gap-2 pt-2">

                  {!expired && !attempted && (
                    <button
                      onClick={() => nav(`/exam/${exam._id}`)}
                      className="flex-1 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium transition"
                    >
                      Start
                    </button>
                  )}

                  {attempted && (
                    <button
                      onClick={() => nav(`/results/${exam._id}`)}
                      className="flex-1 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition"
                    >
                      View Result
                    </button>
                  )}

                  <button
                    onClick={() => nav(`/leaderboard/${exam._id}`)}
                    className="flex-1 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium transition"
                  >
                    Leaderboard
                  </button>

                </div>

              </Card>
            );
          })}

        </div>
      )}

    </div>
  );
}