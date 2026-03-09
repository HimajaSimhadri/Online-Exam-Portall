import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/index.css";

import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";

import { Toaster } from "react-hot-toast";   // ⭐ ADD THIS

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <ThemeProvider>
        <App />
        <Toaster position="top-right" />   {/* ⭐ ADD THIS */}
      </ThemeProvider>
    </AuthProvider>
  </React.StrictMode>
);
