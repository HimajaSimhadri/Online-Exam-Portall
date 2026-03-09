import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import StudentLayout from "./layouts/StudentLayout";
import AdminLayout from "./layouts/AdminLayout";

import StudentDashboard from "./pages/student/Dashboard";
import Exam from "./pages/student/Exam";
import Result from "./pages/student/Result";
import Profile from "./pages/student/Profile";
import Review from "./pages/student/Review";
import Leaderboard from "./pages/student/Leaderboard";

import AdminDashboard from "./pages/admin/Dashboard";
import ManageExams from "./pages/admin/ManageExams";
import ManageQuestions from "./pages/admin/ManageQuestions";
import ManageStudents from "./pages/admin/ManageStudents";
import Results from "./pages/admin/Results";
import ExamPattern from "./pages/admin/ExamPattern";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= AUTH ================= */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= STUDENT ROUTES ================= */}

        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentLayout>
                <StudentDashboard />
              </StudentLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/exam/:examId"
          element={
            <ProtectedRoute role="student">
              <StudentLayout fullWidth>
                <Exam />
              </StudentLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/results/:examId"
          element={
            <ProtectedRoute role="student">
              <StudentLayout>
                <Result />
              </StudentLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/review/:examId"
          element={
            <ProtectedRoute role="student">
              <StudentLayout fullWidth>
                <Review />
              </StudentLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/leaderboard/:examId"
          element={
            <ProtectedRoute role="student">
              <StudentLayout fullWidth>
                <Leaderboard />
              </StudentLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute role="student">
              <StudentLayout>
                <Profile />
              </StudentLayout>
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ROUTES (UPDATED STRUCTURE) ================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          {/* Default Admin Page */}
          <Route index element={<AdminDashboard />} />

          {/* Clean Header URLs */}
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="exams" element={<ManageExams />} />
          <Route path="questions" element={<ManageQuestions />} />
          <Route path="students" element={<ManageStudents />} />
          <Route path="results" element={<Results />} />
          <Route path="exam-pattern" element={<ExamPattern />} />
        </Route>

        {/* ================= OLD ADMIN ROUTES (Redirect for Safety) ================= */}

        <Route path="/manage-exams" element={<Navigate to="/admin/exams" replace />} />
        <Route path="/manage-questions" element={<Navigate to="/admin/questions" replace />} />
        <Route path="/manage-students" element={<Navigate to="/admin/students" replace />} />
        <Route path="/admin-results" element={<Navigate to="/admin/results" replace />} />
        <Route path="/exam-pattern" element={<Navigate to="/admin/exam-pattern" replace />} />

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}