import { useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  name: "",
  description: "",
  color: "#1E3B2F",
  status: "Planning",
  startDate: "",
  dueDate: "",
};

function ProjectModal({ isOpen, onClose, onSave, project }) {
  const [formData, setFormData] = useState(() =>
    project
      ? {
          name: project.name || "",
          description: project.description || "",
          color: project.color || "#1E3B2F",
          status: project.status || "Planning",
          startDate: project.startDate || "",
          dueDate: project.dueDate || "",
        }
      : emptyForm
  );
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Please enter a project name.");
      return;
    }

    if (
      formData.startDate &&
      formData.dueDate &&
      formData.dueDate < formData.startDate
    ) {
      setError("Due date cannot be earlier than the start date.");
      return;
    }

    onSave(formData);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E3B2F]/50 flex items-center justify-center p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold text-[#1E3B2F]">
              {project ? "Edit project" : "Create new project"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {project
                ? "Update your project information."
                : "Add the details for your new project."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:bg-gray-100"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Project name *
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Website Redesign"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1E3B2F] focus:ring-4 focus:ring-[#1E3B2F]/10"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="What is this project about?"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none resize-none focus:border-[#1E3B2F] focus:ring-4 focus:ring-[#1E3B2F]/10"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#1E3B2F]"
              >
                <option>Planning</option>
                <option>In Progress</option>
                <option>Completed</option>
                <option>On Hold</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Project color
              </label>

              <div className="flex items-center gap-3 h-[50px]">
                <input
                  type="color"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  className="w-12 h-10 border-0 bg-transparent cursor-pointer"
                />
                <span className="text-sm text-gray-500">
                  {formData.color}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Start date
              </label>

              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1E3B2F]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Due date
              </label>

              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                min={formData.startDate || undefined}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1E3B2F]"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-500 bg-red-50 rounded-lg p-3">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#1E3B2F] text-white font-semibold hover:bg-[#152B21]"
            >
              {project ? "Save changes" : "Create project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProjectModal;