import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Skeleton from "../../components/Skeleton";

export default function ManageStudents() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const res = await fetch(
          "http://localhost:5000/api/users?role=student",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!res.ok) throw new Error();
        setStudents(await res.json());
      } catch {
        toast.error("Failed to load students");
      } finally {
        setTableLoading(false);
      }
    };

    loadStudents();
  }, []);

  const resetForm = () => {
    setForm({ name: "", email: "", password: "" });
    setEditId(null);
  };

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const addOrUpdateStudent = async () => {
    if (!form.name.trim())
      return toast.error("Name required");

    if (!isValidEmail(form.email))
      return toast.error("Invalid email");

    setLoading(true);

    try {
      const method = editId ? "PUT" : "POST";
      const url = editId
        ? `http://localhost:5000/api/users/${editId}`
        : "http://localhost:5000/api/users";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          role: "student",
        }),
      });

      if (!res.ok) throw new Error();

      const refreshed = await fetch(
        "http://localhost:5000/api/users?role=student",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setStudents(await refreshed.json());

      toast.success(editId ? "Updated" : "Student Added");
      resetForm();
    } catch {
      toast.error("Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const removeStudent = async (id) => {
    if (!window.confirm("Remove this student?")) return;

    try {
      await fetch(
        `http://localhost:5000/api/users/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setStudents((prev) =>
        prev.filter((s) => s._id !== id)
      );

      toast.success("Student Removed");
    } catch {
      toast.error("Delete failed");
    }
  };

  const editStudent = (s) => {
    setForm({
      name: s.name,
      email: s.email,
      password: "",
    });
    setEditId(s._id);
  };

  const filtered = students.filter((s) =>
    (s.name + s.email)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-14">

      <div className="space-y-3">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Students ({students.length})
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Manage registered students and their access.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-8">
        <div className="grid md:grid-cols-4 gap-6">

          <input
            placeholder="Student Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="input-style"
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="input-style"
          />

          {!editId && (
            <input
              type="password"
              placeholder="Temporary Password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="input-style"
            />
          )}

          <button
            onClick={addOrUpdateStudent}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition disabled:opacity-60"
          >
            {loading
              ? "Saving..."
              : editId
              ? "Update"
              : "Add Student"}
          </button>

        </div>
      </div>

      <input
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="input-style"
      />

      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">

            <thead className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 uppercase text-xs tracking-wide">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">

              {tableLoading ? (
                <tr>
                  <td colSpan="4" className="p-6">
                    <Skeleton variant="table" rows={6} />
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-gray-500">
                    No Students Found
                  </td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr
                    key={s._id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  >
                    <td className="p-4 font-medium">{s.name}</td>
                    <td>{s.email}</td>

                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          s.active
                            ? "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400"
                            : "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400"
                        }`}
                      >
                        {s.active ? "Active" : "Blocked"}
                      </span>
                    </td>

                    <td className="space-x-2">
                      <button
                        onClick={() => editStudent(s)}
                        className="px-3 py-1.5 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white text-xs font-semibold transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => removeStudent(s._id)}
                        className="px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-semibold transition"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}