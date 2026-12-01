
import { Check, Trash2, Calendar } from "lucide-react";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between gap-3 p-4 bg-white border border-gray-100 rounded-xl hover:border-purple-200 transition">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => onToggle(task.id)}
          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
            task.completed
              ? "bg-purple-600 border-purple-600 text-white"
              : "border-gray-300 hover:border-purple-500"
          }`}
          aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        >
          {task.completed && <Check size={14} />}
        </button>

        <div className="min-w-0">
          <p
            className={`font-medium text-sm ${
              task.completed
                ? "line-through text-gray-400"
                : "text-gray-800"
            }`}
          >
            {task.title}
          </p>

          {task.dueDate && (
            <p className="flex items-center gap-1 text-xs text-gray-400 mt-1">
              <Calendar size={12} />
              {task.dueDate}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="text-gray-400 hover:text-red-500 transition shrink-0"
        aria-label="Delete task"
      >
        <Trash2 size={17} />
      </button>
    </div>
  );
}

export default TaskItem;
