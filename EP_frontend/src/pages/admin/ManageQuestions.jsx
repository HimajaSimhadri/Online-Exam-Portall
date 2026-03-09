import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Skeleton from "../../components/Skeleton";

export default function ManageQuestions() {
  const [form, setForm] = useState({
    question: "",
    options: ["", "", "", ""],
    correct: 0,
    marks: 1,
  });

  const [questions, setQuestions] = useState([]);
  const [exams, setExams] = useState([]);
  const [selectedExam, setSelectedExam] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const loadExams = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/exams", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setExams(await res.json());
      } catch {
        toast.error("Failed to load exams");
      }
    };
    loadExams();
  }, []);

  useEffect(() => {
    if (!selectedExam) return;

    const loadQuestions = async () => {
      setListLoading(true);
      try {
        const res = await fetch(
          `http://localhost:5000/api/questions/${selectedExam}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setQuestions(await res.json());
      } catch {
        toast.error("Failed to load questions");
      } finally {
        setListLoading(false);
      }
    };

    loadQuestions();
  }, [selectedExam]);

  const resetForm = () => {
    setForm({
      question: "",
      options: ["", "", "", ""],
      correct: 0,
      marks: 1,
    });
    setEditId(null);
  };

  const addOrUpdateQuestion = async () => {
    if (!selectedExam) return toast.error("Select Exam First");
    if (!form.question.trim()) return toast.error("Question required");
    if (form.options.some((o) => !o.trim()))
      return toast.error("All options required");

    setLoading(true);

    try {
      const method = editId ? "PUT" : "POST";
      const url = editId
        ? `http://localhost:5000/api/questions/${editId}`
        : "http://localhost:5000/api/questions";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          examId: selectedExam,
          ...form,
        }),
      });

      if (!res.ok) throw new Error();

      const refreshed = await fetch(
        `http://localhost:5000/api/questions/${selectedExam}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setQuestions(await refreshed.json());

      toast.success(editId ? "Updated" : "Added");
      resetForm();
    } catch {
      toast.error("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const deleteQuestion = async (id) => {
    if (!window.confirm("Delete this question?")) return;

    try {
      await fetch(
        `http://localhost:5000/api/questions/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setQuestions((prev) =>
        prev.filter((q) => q._id !== id)
      );

      toast.success("Deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  const editQuestion = (q) => {
    setForm({
      question: q.question,
      options: q.options,
      correct: q.correct,
      marks: q.marks || 1,
    });
    setEditId(q._id);
  };

  const filteredQuestions = questions.filter((q) =>
    q.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-14">

      <div className="space-y-3">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Manage Questions
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Add, edit and organize questions for each exam.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
        <select
          value={selectedExam}
          onChange={(e) => setSelectedExam(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-600 outline-none transition"
        >
          <option value="">Select Exam</option>
          {exams.map((ex) => (
            <option key={ex._id} value={ex._id}>
              {ex.subject}
            </option>
          ))}
        </select>
      </div>

      {selectedExam && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8 space-y-6">

          <textarea
            placeholder="Enter Question"
            value={form.question}
            onChange={(e) =>
              setForm({ ...form, question: e.target.value })
            }
            rows="3"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none transition resize-none"
          />

          <div className="grid md:grid-cols-2 gap-4">
            {form.options.map((opt, i) => (
              <input
                key={i}
                placeholder={`Option ${i + 1}`}
                value={opt}
                onChange={(e) => {
                  const updated = [...form.options];
                  updated[i] = e.target.value;
                  setForm({ ...form, options: updated });
                }}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none transition"
              />
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4">

            <select
              value={form.correct}
              onChange={(e) =>
                setForm({
                  ...form,
                  correct: Number(e.target.value),
                })
              }
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none transition"
            >
              {form.options.map((_, i) => (
                <option key={i} value={i}>
                  Correct: Option {i + 1}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Marks per Question"
              value={form.marks}
              onChange={(e) =>
                setForm({
                  ...form,
                  marks: Number(e.target.value),
                })
              }
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none transition"
            />

          </div>

          <button
            onClick={addOrUpdateQuestion}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md hover:shadow-lg transition disabled:opacity-60"
          >
            {loading
              ? "Saving..."
              : editId
              ? "Update Question"
              : "Add Question"}
          </button>

        </div>
      )}

      {selectedExam && (
        <input
          placeholder="Search questions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-600 outline-none transition"
        />
      )}

      {listLoading ? (
        <Skeleton variant="card" />
      ) : filteredQuestions.length === 0 ? (
        <div className="text-center text-gray-500 dark:text-gray-400 py-8">
          No Questions Found
        </div>
      ) : (
        <div className="space-y-6">
          {filteredQuestions.map((q, index) => (
            <div
              key={q._id}
              className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition"
            >
              <p className="font-semibold text-gray-900 dark:text-white text-lg">
                Q{index + 1}. {q.question}
              </p>

              <ul className="mt-4 grid md:grid-cols-2 gap-3">
                {q.options.map((opt, i) => (
                  <li
                    key={i}
                    className={`px-4 py-2 rounded-xl text-sm font-medium ${
                      i === q.correct
                        ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400"
                        : "bg-gray-100 dark:bg-gray-800"
                    }`}
                  >
                    {opt}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => editQuestion(q)}
                  className="px-4 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-semibold transition"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteQuestion(q._id)}
                  className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}