import { useEffect, useRef } from "react";

export default function ProfileModal({
  user,
  role,
  onClose,
  onLogout,
}) {
  const modalRef = useRef(null);

  if (!user) return null;

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleOutsideClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  const roleColor =
    role === "admin"
      ? "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300"
      : "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300";

  return (
    <div
      onClick={handleOutsideClick}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <div
        ref={modalRef}
        className="
          bg-white dark:bg-gray-900
          border border-gray-200 dark:border-gray-700
          p-8 rounded-2xl
          shadow-xl
          w-[320px]
          space-y-6
          text-center
          transition-all duration-200
        "
      >
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Profile
        </h2>

        <div className="relative w-20 h-20 mx-auto">
          <div
            className="
              w-20 h-20 rounded-full
              bg-blue-600
              text-white
              flex items-center justify-center
              text-2xl font-semibold
              shadow-sm
            "
          >
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <span className="absolute bottom-1 right-1 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
        </div>

        <div className="space-y-1">
          <p className="font-semibold text-gray-900 dark:text-white">
            {user.name}
          </p>

          <p className="text-sm text-gray-500 dark:text-gray-400 break-all">
            {user.email}
          </p>

          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${roleColor}`}
          >
            {(role || "User").toUpperCase()}
          </span>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-4" />

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="
              flex-1
              bg-gray-200 dark:bg-gray-700
              text-gray-800 dark:text-gray-200
              py-2 rounded-lg
              text-sm font-medium
              hover:bg-gray-300 dark:hover:bg-gray-600
              transition
            "
          >
            Close
          </button>

          <button
            onClick={onLogout}
            className="
              flex-1
              bg-red-500 hover:bg-red-600
              text-white
              py-2 rounded-lg
              text-sm font-medium
              transition
              focus:outline-none focus:ring-2 focus:ring-red-400
            "
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}
