import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";
import { TaskProvider, useTasks } from "./context/TaskContext";
import "./App.css";
import { useEffect } from "react";

function AppContent() {
  const { darkMode } = useTasks();

  // 🌙 Apply dark mode to <html> element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-6">
        <div className="w-full max-w-2xl bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-8">

          <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-8">
            Advanced Task Manager
          </h1>

          <ThemeToggle />

          <div className="mt-6">
            <AddTaskForm />
          </div>

          <div className="mt-6">
            <TaskList />
          </div>

        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}
