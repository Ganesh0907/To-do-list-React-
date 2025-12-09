import { useTasks } from "../context/TaskContext";

export default function TaskItem({ task }) {
  const { deleteTask } = useTasks(); // <-- use correct function name

  return (
    <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 p-4 rounded-xl mb-3 shadow">
      
      {/* Left Section */}
      <div className="flex items-start gap-3">

        {/* ❌ Checkbox removed */}

        <div>
          {/* Task text */}
          <p className="text-gray-900 dark:text-white font-medium capitalize">
            {task.text}
          </p>

          {/* Priority + Category Badges */}
          <div className="flex gap-2 mt-1">

            {/* Priority Badge */}
            <span
              className={`text-xs px-2 py-1 rounded-full font-semibold 
              ${
                task.priority === "High"
                  ? "bg-red-200 dark:bg-red-500 text-red-900 dark:text-white"
                  : task.priority === "Normal"
                  ? "bg-yellow-200 dark:bg-yellow-500 text-yellow-900 dark:text-white"
                  : "bg-green-200 dark:bg-green-500 text-green-900 dark:text-white"
              }`}
            >
              {task.priority}
            </span>

            {/* Category Badge */}
            <span className="text-xs px-2 py-1 rounded-full bg-blue-200 dark:bg-blue-500 text-blue-900 dark:text-white">
              {task.category}
            </span>

          </div>
        </div>
      </div>

      {/* Delete Button */}
      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-500 dark:text-red-400 text-xl font-bold"
      >
        ✖
      </button>
    </div>
  );
}
