import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ExamBarChart from "../../components/charts/ExamBarChart";
import ResultPieChart from "../../components/charts/ResultPieChart";
import Skeleton from "../../components/Skeleton";

export default function Dashboard() {
  const nav = useNavigate();

  const [stats, setStats] = useState({
    questions: 0,
    exams: 0,
    students: 0,
  });

  const [resultStats, setResultStats] = useState({
    pass: 0,
    fail: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/results/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        setStats({
          questions: data.questions || 0,
          exams: data.exams || 0,
          students: data.students || 0,
        });

        setResultStats({
          pass: data.pass || 0,
          fail: data.fail || 0,
        });
      } catch (error) {
        console.error("Stats fetch failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const chartData = [
    { name: "Questions", count: stats.questions },
    { name: "Exams", count: stats.exams },
    { name: "Students", count: stats.students },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-16">

      <div className="space-y-3">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
          Admin Dashboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          Overview of platform activity and performance metrics.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <Skeleton variant="card" />
        ) : (
          <>
            <StatCard title="Total Questions" value={stats.questions} />
            <StatCard title="Total Exams" value={stats.exams} />
            <StatCard title="Total Students" value={stats.students} />
          </>
        )}
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Analytics Overview
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
            <ExamBarChart data={chartData} title="System Overview" />
          </div>

          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
            <ResultPieChart
              pass={resultStats.pass}
              fail={resultStats.fail}
              title="Pass vs Fail Ratio"
            />
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Quick Actions
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ActionButton label="Manage Exams" onClick={() => nav("/manage-exams")} />
          <ActionButton label="Manage Questions" onClick={() => nav("/manage-questions")} />
          <ActionButton label="Manage Students" onClick={() => nav("/manage-students")} />
          <ActionButton label="View Results" onClick={() => nav("/admin-results")} />
          <ActionButton label="Exam Pattern Settings" onClick={() => nav("/exam-pattern")} />
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
        {title}
      </p>
      <h3 className="text-4xl font-bold text-gray-900 dark:text-white">
        {value}
      </h3>
    </div>
  );
}

function ActionButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg shadow-md hover:shadow-xl transition-all duration-200"
    >
      {label}
    </button>
  );
}