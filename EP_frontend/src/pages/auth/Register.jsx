import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authService";
import toast from "react-hot-toast";

export default function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  /* ---------- Redirect If Logged In ---------- */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) nav("/student");
  }, [nav]);

  /* ---------- Email Validation ---------- */
  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  /* ---------- Password Strength ---------- */
  const getStrength = (password) => {
    if (password.length < 6) return "Weak";
    if (/[A-Z]/.test(password) && /[0-9]/.test(password))
      return "Strong";
    return "Medium";
  };

  /* ---------- Form Validation ---------- */
  const validateForm = () => {
    if (!form.name.trim()) return "Name required";
    if (!isValidEmail(form.email)) return "Invalid email";
    if (form.password.length < 6)
      return "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword)
      return "Passwords do not match";
    return "";
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (loading) return;

    const error = validateForm();
    if (error) return toast.error(error);

    setLoading(true);

    try {
      // 🔥 Only send required fields
      const res = await registerUser({
        name: form.name.trim(),
        email: form.email,
        password: form.password,
        role: "student", // Fixed role
      });

      toast.success(res.message || "Account Created 🎉 Please Login");
      nav("/");

    } catch (err) {
      toast.error(err.response?.data || "Registration Failed");
    }

    setLoading(false);
  };

  const strength = getStrength(form.password);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-950 px-4">
      <form
        onSubmit={handleRegister}
        className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border w-full max-w-md space-y-6"
      >
        <h2 className="text-3xl font-semibold text-center">
          Create Student Account
        </h2>

        {/* Name */}
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 rounded-md border bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
        />

        {/* Email */}
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 rounded-md border bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
        />

        {/* Password */}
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

        {/* Strength Indicator */}
        {form.password && (
          <p
            className={`text-sm font-medium ${
              strength === "Strong"
                ? "text-green-600"
                : strength === "Medium"
                ? "text-yellow-600"
                : "text-red-600"
            }`}
          >
            Strength: {strength}
          </p>
        )}

        {/* Confirm Password */}
        <input
          name="confirmPassword"
          type={showPass ? "text" : "password"}
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          className="w-full p-3 rounded-md border bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
        />

        {/* Register Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold transition ${
            loading
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 text-white"
          }`}
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer font-medium hover:underline"
            onClick={() => nav("/")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}