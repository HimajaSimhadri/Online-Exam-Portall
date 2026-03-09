import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import toast from "react-hot-toast";

export default function Login() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "student",
    remember: false,
  });

  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  /* ---------- Auto Redirect If Logged In ---------- */
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (token && savedUser) {
      if (savedUser.role === "admin") nav("/admin");
      else nav("/student");
    }
  }, [nav]);

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!isValidEmail(form.email))
      return toast.error("Enter valid email");

    if (!form.password)
      return toast.error("Enter password");

    setLoading(true);

    try {
      const res = await loginUser({
        email: form.email,
        password: form.password,
      });

      // 🔥 Store Auth Data
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      localStorage.setItem("role", res.user.role);

      toast.success(`Welcome ${res.user.name} 🚀`);

      // 🔥 Redirect Based on Backend Role
      if (res.user.role === "admin") nav("/admin");
      else nav("/student");

    } catch (err) {
      toast.error(err.response?.data || "Login Failed");
    }

    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-950 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border w-full max-w-md space-y-6"
      >
        <h2 className="text-3xl font-semibold text-center">
          Examination Portal
        </h2>

        {/* Role Toggle (UI only, no strict validation) */}
        <div className="flex gap-3">
          {["student", "admin"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setForm({ ...form, role: r })}
              className={`flex-1 py-2 rounded-lg border font-medium transition ${
                form.role === r
                  ? r === "admin"
                    ? "bg-purple-600 text-white border-purple-600"
                    : "bg-blue-600 text-white border-blue-600"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-500"
              }`}
            >
              {r === "admin" ? "Admin" : "Student"}
            </button>
          ))}
        </div>

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 rounded-md border bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
        />

        <div className="relative">
          <input
            name="password"
            type={showPass ? "text" : "password"}
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 rounded-md border bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
          />
          <span
            onClick={() => setShowPass(!showPass)}
            className="absolute right-3 top-3 cursor-pointer text-sm text-blue-600"
          >
            {showPass ? "Hide" : "Show"}
          </span>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="remember"
            checked={form.remember}
            onChange={handleChange}
          />
          Remember Me
        </label>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold transition ${
            loading
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="text-center text-sm text-gray-500 space-y-2">
          <p
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={() => nav("/forgot-password")}
          >
            Forgot Password?
          </p>

          <p>
            New User?{" "}
            <span
              className="text-blue-600 cursor-pointer font-medium hover:underline"
              onClick={() => nav("/register")}
            >
              Register
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}