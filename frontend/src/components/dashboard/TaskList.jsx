
import {
  CalendarDays,
  MoreHorizontal,
} from "lucide-react";

export default function TaskList({ tasks }) {
  const priorityStyles = {
    High: "bg-red-50 text-red-600",
    Medium: "bg-amber-50 text-amber-600",
    Low: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

      <div className="flex items-center justify-between border-b border-gray-100 p-5">
        <div>
          <h3 className="font-semibold text-gray-800">
            Recent Tasks
          </h3>
          <p className="mt-1 text-xs text-gray-400">
            Keep track of your latest tasks
          </p>
        </div>

        <button className="text-sm font-semibold text-[#7562D9] hover:text-indigo-800">
          View all
        </button>
      </div>

      <div className="divide-y divide-gray-100">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex flex-col gap-3 px-5 py-4 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-3">
              <input
                type="checkbox"
                defaultChecked={task.completed}
                className="mt-1 h-4 w-4 cursor-pointer accent-indigo-600"
              />

              <div className="min-w-0">
                <p
                  className={`truncate text-sm font-medium ${
                    task.completed
                      ? "text-gray-400 line-through"
                      : "text-gray-800"
                  }`}
                >
                  {task.title}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {task.project}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pl-7 sm:pl-0">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  priorityStyles[task.priority]
                }`}
              >
                {task.priority}
              </span>

              <div className="flex items-center gap-1.5 whitespace-nowrap text-xs text-gray-400">
                <CalendarDays size={14} />
                {task.dueDate}
              </div>

              <button className="text-gray-400 hover:text-gray-700">
                <MoreHorizontal size={19} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
