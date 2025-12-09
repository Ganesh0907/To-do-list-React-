import { createContext, useContext, useState, useEffect } from "react";
import { getFromStorage, saveToStorage } from "../utils/storage";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  
  const [tasks, setTasks] = useState(() => getFromStorage("tasks"));
  const [darkMode, setDarkMode] = useState(() => getFromStorage("darkMode") || false);

  // Save tasks in localStorage
  useEffect(() => {
    saveToStorage("tasks", tasks);
  }, [tasks]);

  // Save dark mode in localStorage
  useEffect(() => {
    saveToStorage("darkMode", darkMode);
  }, [darkMode]);

  // ADD TASK
  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  // DELETE TASK
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // TOGGLE TASK COMPLETED STATE
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // DRAG-AND-DROP REORDER
  const reorderTasks = (newOrder) => {
    setTasks(newOrder);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        toggleTask,
        reorderTasks,
        darkMode,
        setDarkMode,   // ⬅️ FIX: Now available everywhere
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);
