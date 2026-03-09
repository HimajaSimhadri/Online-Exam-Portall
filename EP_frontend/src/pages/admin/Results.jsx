import { useEffect, useState } from "react";

export default function Results() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchStudent, setSearchStudent] = useState("");
  const [searchSubject, setSearchSubject] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const loadResults = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/results/admin/all",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) throw new Error("Failed to fetch results");

        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.error("Error loading admin results:", err);
      } finally {
        setLoading(false);
      }
    };

    loadResults();
  }, [token]);

  const filteredResults = results.filter((r) =>
    r.studentName?.toLowerCase().includes(searchStudent.toLowerCase()) &&
    r.exam?.toLowerCase().includes(searchSubject.toLowerCase())
  );

  const handleDownloadExcel = async () => {
    try {
      const res = await fetch(
        "http://localhost:5000/api/results/admin/excel",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "All_Student_Results.xlsx";
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Failed to download Excel");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Results...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 p-8">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            All Student Results
          </h2>

          <button
            onClick={handleDownloadExcel}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow"
          >
            Download Excel
          </button>
        </div>

        <div className="flex flex-wrap gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by student name..."
            value={searchStudent}
            onChange={(e) => setSearchStudent(e.target.value)}
            className="px-4 py-2 border rounded-lg w-60"
          />

          <input
            type="text"
            placeholder="Filter by subject..."
            value={searchSubject}
            onChange={(e) => setSearchSubject(e.target.value)}
            className="px-4 py-2 border rounded-lg w-60"
          />
        </div>

        {filteredResults.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">
            No Results Found
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300 dark:border-gray-700 text-sm uppercase text-gray-500 dark:text-gray-400">
                  <th className="py-3">Student</th>
                  <th>Email</th>
                  <th>Exam</th>
                  <th>Score</th>
                  <th>Percentage</th>
                  <th>Status</th>
                  <th>Rank</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredResults.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-gray-200 dark:border-gray-800 text-sm"
                  >
                    <td className="py-3 font-medium">{r.studentName}</td>
                    <td>{r.studentEmail}</td>
                    <td>{r.exam}</td>
                    <td>{r.score} / {r.total}</td>
                    <td>{r.percentage}%</td>
                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          r.status === "pass"
                            ? "bg-green-600 text-white"
                            : "bg-red-600 text-white"
                        }`}
                      >
                        {r.status.toUpperCase()}
                      </span>
                    </td>
                    <td>#{r.rank}</td>
                    <td>{new Date(r.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}