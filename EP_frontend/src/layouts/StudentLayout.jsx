import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function StudentLayout({
  children,
  title = "Student Dashboard",
  fullWidth = false,
  examMode = false,
}) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-200">

      {!examMode && <Navbar title={title} />}

      <main className={`flex-1 ${examMode ? "" : "px-4 md:px-6 py-8"}`}>
        
        {examMode ? (
          <div className="w-full min-h-screen">
            {children}
          </div>
        ) : (
          <div
            className={`
              ${fullWidth ? "w-full" : "max-w-6xl mx-auto"}
              bg-white dark:bg-gray-900
              rounded-2xl
              border border-gray-200 dark:border-gray-800
              shadow-sm
              p-6 md:p-8
              transition-all duration-200
            `}
          >
            {children}
          </div>
        )}

      </main>

      {!examMode && (
        <Footer
          company="Online Examination Portal"
          version="1.0"
        />
      )}
    </div>
  );
}