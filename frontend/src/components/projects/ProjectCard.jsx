import {
  CalendarDays,
  CheckCircle2,
  MoreHorizontal,
  Pencil,
  Trash2,
  Users,
  ArrowUpRight,
} from "lucide-react";

function ProjectCard({ project, onEdit, onDelete, onOpen }) {
  const statusStyles = {
    "In Progress": "bg-blue-50 text-blue-600",
    Completed: "bg-green-50 text-green-600",
    Planning: "bg-purple-50 text-purple-600",
    "On Hold": "bg-orange-50 text-orange-600",
  };

  const progress = project.progress || 0;

  return (
    <article className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
      {/* Card heading */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${project.color}20` }}
          >
            <div
              className="w-4 h-4 rounded-md"
              style={{ backgroundColor: project.color }}
            />
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold text-[#202438] truncate">
              {project.name}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              Project #{project.id}
            </p>
          </div>
        </div>

        <div className="relative group shrink-0">
          <button
            type="button"
            className="p-2 rounded-lg text-gray-400 hover:bg-gray-100"
            aria-label={`Actions for ${project.name}`}
          >
            <MoreHorizontal size={20} />
          </button>

          <div className="hidden group-hover:block group-focus-within:block absolute right-0 top-9 z-20 w-36 bg-white border border-gray-100 rounded-xl shadow-lg p-1">
            <button
              type="button"
              onClick={() => onEdit(project)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <Pencil size={15} /> Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(project)}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-lg"
            >
              <Trash2 size={15} /> Delete
            </button>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 leading-6 mt-5 min-h-[48px]">
        {project.description}
      </p>

      {/* Status */}
      <div className="mt-4">
        <span
          className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
            statusStyles[project.status] || "bg-gray-100 text-gray-600"
          }`}
        >
          {project.status}
        </span>
      </div>

      {/* Progress */}
      <div className="mt-5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-medium text-gray-500">
            Project progress
          </span>
          <span className="text-xs font-semibold text-[#202438]">
            {progress}%
          </span>
        </div>

        <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${progress}%`,
              backgroundColor: project.color,
            }}
          />
        </div>
      </div>

      {/* Footer details */}
      <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-gray-500 text-xs">
          <CheckCircle2 size={15} />
          <span>
            {project.completedTasks}/{project.tasks} tasks
          </span>
        </div>

        <div className="flex -space-x-2">
          {project.members.slice(0, 3).map((member, index) => (
            <div
              key={`${member.initials}-${index}`}
              title={member.name}
              className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-700"
              style={{ backgroundColor: member.color }}
            >
              {member.initials}
            </div>
          ))}

          {project.members.length > 3 && (
            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-semibold text-gray-600">
              +{project.members.length - 3}
            </div>
          )}
        </div>
      </div>

      {/* Due date and open button */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <CalendarDays size={15} />
          {project.dueDate
            ? new Date(`${project.dueDate}T00:00:00`).toLocaleDateString(
                "en-US",
                { month: "short", day: "numeric", year: "numeric" }
              )
            : "No due date"}
        </div>

        <button
          type="button"
          onClick={() => onOpen(project)}
          className="flex items-center gap-1 text-sm font-semibold text-[#7562D9] hover:text-[#5945C4]"
        >
          View <ArrowUpRight size={16} />
        </button>
      </div>

      <span className="sr-only">
        <Users size={1} />
      </span>
    </article>
  );
}

export default ProjectCard;