import { useNavigate, useLocation, Link } from "react-router-dom";
import { useState } from "react";
import ProfileModal from "./ProfileModal";

export default function Navbar({ toggleSidebar }) {
  const nav = useNavigate();
  const location = useLocation();
  const [showProfile, setShowProfile] = useState(false);

  const token = localStorage.getItem("token");

  let role = null;
  if (token) {
    try {
      const decoded = JSON.parse(atob(token.split(".")[1]));
      role = decoded.role;
    } catch {}
  }

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const handleLogout = () => {
    localStorage.clear();
    nav("/");
  };

  const roleColor =
    role === "admin"
      ? "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300"
      : "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300";

  const navLinks =
    role === "admin"
      ? [
          { name: "Dashboard", path: "/admin/dashboard" },
          { name: "Students", path: "/admin/students" },
          { name: "Exams", path: "/admin/exams" },
          { name: "Questions", path: "/admin/questions" },
          { name: "Results", path: "/admin/results" },
        ]
      : [];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="relative max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          {/* LEFT: Branding */}
          <div className="flex items-center gap-6">
            {toggleSidebar && (
              <button
                onClick={toggleSidebar}
                className="text-2xl md:hidden text-gray-600 dark:text-gray-300 hover:text-blue-600 transition"
              >
                ☰
              </button>
            )}

            <div className="flex flex-col leading-tight">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest text-gray-900 dark:text-white">
                AENEXZ
              </h1>
              <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                Online Exam Portal
              </p>
            </div>
          </div>

          {/* CENTER SECTION */}
          {role === "admin" ? (
            <div className="hidden md:flex items-center gap-12">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-lg md:text-xl font-semibold transition-all duration-300 ${
                    location.pathname === link.path
                      ? "text-blue-600"
                      : "text-gray-700 dark:text-gray-300 hover:text-blue-600"
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <span className="absolute left-0 -bottom-2 w-full h-[2px] bg-blue-600 rounded-full"></span>
                  )}
                </Link>
              ))}
            </div>
          ) : (
            role === "student" && (
              <div className="absolute left-1/2 transform -translate-x-1/2">
                <h2 className="text-xl md:text-2xl font-semibold tracking-wide text-gray-800 dark:text-gray-200">
                  STUDENT
                </h2>
              </div>
            )
          )}

          {/* RIGHT: Role + Profile + Logout */}
          <div className="flex items-center gap-4">

            {role && (
              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full ${roleColor}`}
              >
                {role.toUpperCase()}
              </span>
            )}

            {user && (
              <div
                onClick={() => setShowProfile(true)}
                className="relative cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold shadow-sm transition-transform duration-200 group-hover:scale-105">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
              </div>
            )}

            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-red-500 hover:bg-red-600 text-white transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {showProfile && (
        <ProfileModal
          user={user}
          role={role}
          onClose={() => setShowProfile(false)}
          onLogout={handleLogout}
        />
      )}
    </>
  );
}