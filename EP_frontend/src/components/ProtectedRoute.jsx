import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Loader from "./Loader";

export default function ProtectedRoute({
  children,
  allowedRoles = [],
}) {
  const [checking, setChecking] = useState(true);

  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  useEffect(() => {
    const timer = setTimeout(() => {
      setChecking(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  if (checking) {
    return (
      <Loader
        fullScreen
        text="Checking authentication..."
        variant="spinner"
      />
    );
  }

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    if (userRole === "admin") {
      return <Navigate to="/admin" replace />;
    }

    if (userRole === "student") {
      return <Navigate to="/student" replace />;
    }

    return <Navigate to="/" replace />;
  }

  return children;
}