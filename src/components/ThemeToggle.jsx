import { useTasks } from "../context/TaskContext";

export default function ThemeToggle() {
  const { darkMode, setDarkMode } = useTasks();

  return (
    <div className="flex justify-end mb-4">
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="flex items-center gap-2 bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg shadow transition-all hover:scale-105"
      >
        <span className="text-gray-900 dark:text-white font-medium">
          {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </span>
      </button>
    </div>
  );
}
