export default function Footer({
  version = "1.0",
  company = "Online Examination Portal",
}) {
  return (
    <footer
      className="
        bg-white dark:bg-gray-900
        border-t border-gray-200 dark:border-gray-700
        text-gray-500 dark:text-gray-400
      "
    >
      <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between text-xs">

        <p>
          © {new Date().getFullYear()} {company}
        </p>

        <p>
          Version {version}
        </p>

      </div>
    </footer>
  );
}