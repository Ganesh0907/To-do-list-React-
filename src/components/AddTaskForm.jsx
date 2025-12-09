import { useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function AddTaskForm() {
  const { addTask } = useTasks();

  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [category, setCategory] = useState("General");

  const handleSubmit = (e) => {
    e.preventDefault();

    addTask({
      id: crypto.randomUUID(),
      text,
      priority,
      category,
      completed: false,
    });

    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 flex-wrap">

      {/* Task Input */}
      <input
        type="text"
        className="flex-1 min-w-[200px] px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 
                   bg-white dark:bg-gray-700 text-gray-900 dark:text-white
                   focus:ring-2 focus:ring-blue-500 focus:outline-none"
        placeholder="Enter task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
      />

      {/* Priority Dropdown */}
      <select
        className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 
                   text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="Low">Low</option>
        <option value="Normal">Normal</option>
        <option value="High">High</option>
      </select>

      {/* Category Dropdown */}
      <select
        className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 
                   text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="General">General</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Health">Health</option>
        <option value="Study">Study</option>
      </select>

      {/* Add Button */}
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow 
                   transition-all hover:scale-105"
      >
        Add
      </button>

    </form>
  );
}
