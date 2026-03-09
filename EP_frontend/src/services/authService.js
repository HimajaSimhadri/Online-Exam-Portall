import api from "./api";

/* =========================
   SESSION STORAGE HELPER
========================= */
const setSession = (token, user) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("role", user.role);
};

const clearSession = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("role");
};

/* =========================
   ERROR FORMATTER
========================= */
const extractError = (err) => {
  return (
    err?.response?.data?.message ||
    err?.response?.data ||
    err?.message ||
    "Something went wrong"
  );
};

/* =========================
   REGISTER USER
========================= */
export const registerUser = async (data) => {
  try {
    const res = await api.post("/auth/register", data);

    return {
      success: true,
      message: res.data?.message || "Registered Successfully",
    };
  } catch (err) {
    console.error("Register Error:", err);
    return {
      success: false,
      message: extractError(err),
    };
  }
};

/* =========================
   LOGIN USER
========================= */
export const loginUser = async (data) => {
  try {
    const res = await api.post("/auth/login", data);

    const { token, user } = res.data;

    if (!token || !user) {
      return {
        success: false,
        message: "Invalid server response",
      };
    }

    setSession(token, user);

    return {
      success: true,
      token,
      user,
    };
  } catch (err) {
    console.error("Login Error:", err);
    return {
      success: false,
      message: extractError(err),
    };
  }
};

/* =========================
   LOGOUT USER
========================= */
export const logoutUser = () => {
  clearSession();
  window.location.href = "/";
};

/* =========================
   GET CURRENT USER
========================= */
export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

/* =========================
   CHECK AUTH
========================= */
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};