import { NavLink } from "react-router-dom";

export default function Sidebar({ isOpen = true, role = "admin" }) {

  const baseClass =
    "group flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 relative";

  const getLinkClass = (isActive) =>
    `
    ${baseClass}
    ${
      isActive
        ? "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400 font-semibold"
        : "hover:bg-gray-100 dark:hover:bg-gray-800"
    }
  `;

  const adminMenu = [
    { to: "/admin", label: "Dashboard", icon: "🏠" },
    { to: "/manage-exams", label: "Exams", icon: "📝" },
    { to: "/manage-questions", label: "Questions", icon: "❓" },
    { to: "/manage-students", label: "Students", icon: "👨‍🎓" },
    { to: "/admin-results", label: "Results", icon: "📊" },
  ];

  const studentMenu = [
    { to: "/student", label: "Dashboard", icon: "🏠" },
    { to: "/available-exams", label: "Exams", icon: "📝" },
    { to: "/my-results", label: "My Results", icon: "📊" },
    { to: "/leaderboard", label: "Leaderboard", icon: "🏆" },
  ];

  const menuItems = role === "admin" ? adminMenu : studentMenu;

  return (
    <div
      className={`
        bg-white dark:bg-gray-900
        text-gray-800 dark:text-gray-200
        min-h-screen py-6 px-4
        border-r border-gray-200 dark:border-gray-700
        transition-all duration-300
        ${isOpen ? "w-64" : "w-20"}
      `}
    >
      <nav className="space-y-2">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.to}
            className={({ isActive }) => getLinkClass(isActive)}
          >
            <span className="text-lg">{item.icon}</span>

            {isOpen && (
              <span className="text-sm font-medium">
                {item.label}
              </span>
            )}

            {!isOpen && (
              <span
                className="
                  absolute left-16
                  bg-gray-900 text-white text-xs
                  px-2 py-1 rounded-md
                  opacity-0 group-hover:opacity-100
                  transition
                  pointer-events-none
                  whitespace-nowrap
                  shadow-md
                "
              >
                {item.label}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}