import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Skeleton from "../../components/Skeleton";

export default function ManageExams() {
  const [form, setForm] = useState({
    subject: "",
    totalQuestions: "",
    duration: 60,
    passMark: 40,
    negativeMarking: false,
    negativePercent: 0,
  });

  const [exams, setExams] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const loadExams = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/exams", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error();
        setExams(await res.json());
      } catch {
        toast.error("Failed to load exams");
      } finally {
        setTableLoading(false);
      }
    };

    loadExams();
  }, []);

  const resetForm = () => {
    setForm({
      subject: "",
      totalQuestions: "",
      duration: 60,
      passMark: 40,
      negativeMarking: false,
      negativePercent: 0,
    });
    setEditId(null);
  };

  const addOrUpdateExam = async () => {
    if (!form.subject.trim())
      return toast.error("Subject is required");

    if (form.totalQuestions <= 0)
      return toast.error("Invalid question count");

    setLoading(true);

    try {
      const method = editId ? "PUT" : "POST";
      const url = editId
        ? `http://localhost:5000/api/exams/${editId}`
        : "http://localhost:5000/api/exams";

      const payload = {
        subject: form.subject,
        totalQuestions: Number(form.totalQuestions),
        duration: Number(form.duration),
        passMark: Number(form.passMark),
        negativeMarking: form.negativeMarking,
        negativePercent: form.negativeMarking
          ? Number(form.negativePercent)
          : 0,
      };

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error();

      const updatedList = await fetch(
        "http://localhost:5000/api/exams",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setExams(await updatedList.json());

      toast.success(editId ? "Exam Updated" : "Exam Added");
      resetForm();
    } catch {
      toast.error("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const deleteExam = async (id) => {
    if (!window.confirm("Delete this exam?")) return;

    try {
      await fetch(`http://localhost:5000/api/exams/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      setExams(exams.filter((e) => e._id !== id));
      toast.success("Exam Deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  const editExam = (exam) => {
    setForm({
      subject: exam.subject,
      totalQuestions: exam.totalQuestions,
      duration: exam.duration || 60,
      passMark: exam.passMark || 40,
      negativeMarking: exam.negativeMarking || false,
      negativePercent: exam.negativePercent || 0,
    });
    setEditId(exam._id);
  };

  const filteredExams = exams.filter((e) =>
    e.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-14">

      <div className="space-y-3">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Manage Exams
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Create, update and organize exam configurations.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 space-y-6">

        <div className="grid md:grid-cols-3 gap-6">
          <input
            placeholder="Exam Subject"
            value={form.subject}
            onChange={(e) =>
              setForm({ ...form, subject: e.target.value })
            }
            className="input-style"
          />

          <input
            type="number"
            placeholder="Total Questions"
            value={form.totalQuestions}
            onChange={(e) =>
              setForm({ ...form, totalQuestions: e.target.value })
            }
            className="input-style"
          />

          <input
            type="number"
            placeholder="Duration (Minutes)"
            value={form.duration}
            onChange={(e) =>
              setForm({ ...form, duration: e.target.value })
            }
            className="input-style"
          />

          <input
            type="number"
            placeholder="Pass Percentage"
            value={form.passMark}
            onChange={(e) =>
              setForm({ ...form, passMark: e.target.value })
            }
            className="input-style"
          />

          <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-700">
            <span className="text-sm font-medium">
              Enable Negative Marking
            </span>

            <input
              type="checkbox"
              checked={form.negativeMarking}
              onChange={(e) =>
                setForm({
                  ...form,
                  negativeMarking: e.target.checked,
                })
              }
              className="w-5 h-5 accent-blue-600"
            />
          </div>

          {form.negativeMarking && (
            <input
              type="number"
              placeholder="Negative %"
              value={form.negativePercent}
              onChange={(e) =>
                setForm({
                  ...form,
                  negativePercent: e.target.value,
                })
              }
              className="input-style"
            />
          )}
        </div>

        <div className="flex justify-end">
          <button
            onClick={addOrUpdateExam}
            disabled={loading}
            className="px-8 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60"
          >
            {loading ? "Saving..." : editId ? "Update Exam" : "Add Exam"}
          </button>
        </div>

      </div>

      <input
        placeholder="Search exam..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-600 outline-none transition"
      />

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 uppercase text-xs tracking-wide">
            <tr>
              <th className="p-4 text-left">Subject</th>
              <th>Total Q</th>
              <th>Duration</th>
              <th>Pass %</th>
              <th>Negative</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">

            {tableLoading ? (
              <tr>
                <td colSpan="6" className="p-6">
                  <Skeleton rows={6} />
                </td>
              </tr>
            ) : filteredExams.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No Exams Found
                </td>
              </tr>
            ) : (
              filteredExams.map((e) => (
                <tr
                  key={e._id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <td className="p-4 font-medium">{e.subject}</td>
                  <td>{e.totalQuestions}</td>
                  <td>{e.duration} min</td>
                  <td>{e.passMark}%</td>
                  <td>
                    {e.negativeMarking
                      ? `${e.negativePercent}%`
                      : "No"}
                  </td>
                  <td className="space-x-2">
                    <button
                      onClick={() => editExam(e)}
                      className="px-3 py-1.5 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white text-xs font-semibold transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteExam(e._id)}
                      className="px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-semibold transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}

          </tbody>
        </table>

      </div>
    </div>
  );
}