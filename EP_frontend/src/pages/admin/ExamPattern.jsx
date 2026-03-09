import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Skeleton from "../../components/Skeleton";

export default function ExamPattern() {
  const [exams, setExams] = useState([]);
  const [selectedExam, setSelectedExam] = useState("");

  const [settings, setSettings] = useState({
    duration: 60,
    passMark: 40,
    negativeMarking: false,
    negativeValue: 0.25,
    oneAttemptOnly: true,
    shuffleQuestions: true,
    shuffleOptions: true,
    status: "draft",
  });

  const [loading, setLoading] = useState(false);
  const [examLoading, setExamLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const loadExams = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/exams", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setExams(data);
      } catch {
        toast.error("Failed to load exams");
      } finally {
        setExamLoading(false);
      }
    };
    loadExams();
  }, [token]);

  useEffect(() => {
    if (!selectedExam) return;

    const loadSettings = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/exam-settings/${selectedExam}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const data = await res.json();

        if (data) {
          setSettings((prev) => ({
            ...prev,
            ...data,
          }));
        }
      } catch {
        toast.error("Failed to load settings");
      }
    };

    loadSettings();
  }, [selectedExam, token]);

  const saveSettings = async () => {
    if (!selectedExam) return toast.error("Select Exam First");
    if (settings.duration <= 0) return toast.error("Invalid Duration");
    if (settings.passMark <= 0 || settings.passMark > 100)
      return toast.error("Invalid Pass Percentage");

    setLoading(true);

    try {
      await fetch("http://localhost:5000/api/exam-settings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          examId: selectedExam,
          ...settings,
        }),
      });

      toast.success("Exam Settings Updated Successfully");
    } catch {
      toast.error("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-10 space-y-12">

        <div className="space-y-3">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Exam Settings
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Configure grading rules, exam behavior, and publishing controls.
          </p>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Select Exam
          </label>

          {examLoading ? (
            <Skeleton rows={2} />
          ) : (
            <select
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-600 outline-none transition"
            >
              <option value="">Choose an exam</option>
              {exams.map((ex) => (
                <option key={ex._id} value={ex._id}>
                  {ex.subject}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <InputField
            label="Exam Duration (Minutes)"
            value={settings.duration}
            onChange={(v) => setSettings({ ...settings, duration: v })}
          />

          <InputField
            label="Pass Percentage"
            value={settings.passMark}
            onChange={(v) => setSettings({ ...settings, passMark: v })}
          />
        </div>

        <div className="space-y-6">
          <ToggleField
            label="Enable Negative Marking"
            checked={settings.negativeMarking}
            onChange={(v) =>
              setSettings({ ...settings, negativeMarking: v })
            }
          />

          {settings.negativeMarking && (
            <InputField
              label="Negative Marks per Wrong Answer"
              value={settings.negativeValue}
              onChange={(v) =>
                setSettings({ ...settings, negativeValue: v })
              }
            />
          )}

          <ToggleField
            label="Allow Only One Attempt"
            checked={settings.oneAttemptOnly}
            onChange={(v) =>
              setSettings({ ...settings, oneAttemptOnly: v })
            }
          />

          <ToggleField
            label="Shuffle Questions"
            checked={settings.shuffleQuestions}
            onChange={(v) =>
              setSettings({ ...settings, shuffleQuestions: v })
            }
          />

          <ToggleField
            label="Shuffle Options"
            checked={settings.shuffleOptions}
            onChange={(v) =>
              setSettings({ ...settings, shuffleOptions: v })
            }
          />

          <ToggleField
            label="Publish Exam"
            checked={settings.status === "published"}
            onChange={(v) =>
              setSettings({
                ...settings,
                status: v ? "published" : "draft",
              })
            }
          />
        </div>

        <button
          onClick={saveSettings}
          disabled={loading}
          className="w-full py-4 rounded-xl font-semibold text-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Saving..." : "Save Settings"}
        </button>

      </div>
    </div>
  );
}

function InputField({ label, value, onChange }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
        {label}
      </label>
      <input
        type="number"
        value={value ?? ""}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-600 outline-none transition"
      />
    </div>
  );
}

function ToggleField({ label, checked, onChange }) {
  return (
    <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-800 px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-700">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </span>

      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`w-12 h-6 flex items-center rounded-full p-1 transition-all duration-200 ${
          checked ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"
        }`}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full shadow transform transition-transform duration-200 ${
            checked ? "translate-x-6" : ""
          }`}
        />
      </button>
    </div>
  );
}