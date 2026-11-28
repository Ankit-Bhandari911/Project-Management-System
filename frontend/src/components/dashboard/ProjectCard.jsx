
import { CalendarDays, MoreHorizontal } from "lucide-react";

export default function ProjectCard({
  name,
  description,
  progress,
  status,
  color,
  dueDate,
  members,
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">

      {/* Card heading */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="h-11 w-11 rounded-xl"
            style={{ backgroundColor: `${color}20` }}
          >
            <div
              className="flex h-full items-center justify-center text-lg font-bold"
              style={{ color }}
            >
              {name.charAt(0)}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800">
              {name}
            </h3>
            <p className="mt-1 text-xs text-gray-400">
              {description}
            </p>
          </div>
        </div>

        <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100">
          <MoreHorizontal size={21} />
        </button>
      </div>

      {/* Status */}
      <div className="mt-5 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            status === "Completed"
              ? "bg-emerald-50 text-emerald-600"
              : status === "On Hold"
                ? "bg-amber-50 text-amber-600"
                : "bg-indigo-50 text-indigo-600"
          }`}
        >
          {status}
        </span>

        <span className="text-sm font-semibold text-gray-700">
          {progress}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${progress}%`,
            backgroundColor: color,
          }}
        />
      </div>

      {/* Card footer */}
      <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
        <div className="flex -space-x-2">
          {members.map((member) => (
            <div
              key={member.initials}
              title={member.name}
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold"
              style={{
                backgroundColor: member.bg,
                color: member.text,
              }}
            >
              {member.initials}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <CalendarDays size={14} />
          {dueDate}
        </div>
      </div>
    </div>
  );
}
