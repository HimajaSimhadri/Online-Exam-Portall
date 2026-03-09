import axios from "axios";

/* ================================
   BASE URL (Environment Based)
================================ */
const BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

/* ================================
   AXIOS INSTANCE
================================ */
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/* ================================
   REQUEST INTERCEPTOR
================================ */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ================================
   RESPONSE INTERCEPTOR
================================ */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Unauthorized → Auto logout
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/";
    }

    // Network error
    if (!error.response) {
      console.error("Network Error");
    }

    return Promise.reject(error);
  }
);

export default api;