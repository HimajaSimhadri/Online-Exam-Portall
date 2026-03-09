import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/users/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch profile");
        }

        setUser(data);
      } catch {
        alert("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Profile...
      </div>
    );

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center">
        No User Data
      </div>
    );

  const firstLetter =
    user?.name?.length > 0
      ? user.name.charAt(0).toUpperCase()
      : "U";

  const roleStyle =
    user.role === "admin"
      ? "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300"
      : "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300";

  return (
    <div className="flex justify-center items-center min-h-screen px-4 bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-200">
      <div className="w-full max-w-md text-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 shadow-sm">

        <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center text-3xl font-semibold bg-blue-600 text-white shadow-sm">
          {firstLetter}
        </div>

        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          {user.name}
        </h2>

        <span
          className={`inline-block mt-3 px-4 py-1 text-xs font-semibold rounded-full ${roleStyle}`}
        >
          {user.role.toUpperCase()}
        </span>

        <div className="my-6 h-px bg-gray-200 dark:bg-gray-800" />

        <div className="text-left space-y-2 text-sm">
          <p className="text-gray-500 dark:text-gray-400">
            Email
          </p>

          <p className="break-all font-medium text-gray-900 dark:text-white">
            {user.email}
          </p>
        </div>

      </div>
    </div>
  );
}