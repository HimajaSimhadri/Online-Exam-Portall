import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AdminLayout({
  title = "Admin Dashboard",
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">

      {/* Top Navbar */}
      <Navbar title={title} />

      {/* Main Content */}
      <main className="flex-1 px-4 md:px-10 py-8">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <Footer
        company="Online Examination Portal"
        version="1.0"
      />

    </div>
  );
}