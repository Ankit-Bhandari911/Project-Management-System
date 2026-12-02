import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  FolderKanban,
  CheckCircle2,
  Clock3,
  PauseCircle,
  FolderOpen,
} from "lucide-react";
import toast from "react-hot-toast";

import Sidebar from "../components/layouts/Sidebar";
import Topbar from "../components/layouts/Topbar";

import ProjectCard from "../components/projects/ProjectCard";
import ProjectModal from "../components/projects/ProjectModal";
import ProjectFilters from "../components/projects/ProjectFilters";

import { initialProjects } from "../data/mockData";

function Projects() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [view, setView] = useState("grid");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Search and filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || project.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [projects, search, status]);

  // Project summary statistics
  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: FolderKanban,
      iconColor: "text-[#1E3B2F]",
      iconBg: "bg-[#F4EAD5]",
    },
    {
      title: "In Progress",
      value: projects.filter((p) => p.status === "In Progress").length,
      icon: Clock3,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
    },
    {
      title: "Completed",
      value: projects.filter((p) => p.status === "Completed").length,
      icon: CheckCircle2,
      iconColor: "text-green-600",
      iconBg: "bg-green-50",
    },
    {
      title: "On Hold",
      value: projects.filter((p) => p.status === "On Hold").length,
      icon: PauseCircle,
      iconColor: "text-orange-600",
      iconBg: "bg-orange-50",
    },
  ];

  // Open modal for creating a project
  const handleCreate = () => {
    setSelectedProject(null);
    setIsModalOpen(true);
  };

  // Open modal for editing a project
  const handleEdit = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // Save new or edited project
  const handleSave = (formData) => {
    if (selectedProject) {
      setProjects((prev) =>
        prev.map((project) =>
          project.id === selectedProject.id
            ? { ...project, ...formData }
            : project
        )
      );

      toast.success("Project updated successfully!");
    } else {
      const newProject = {
        ...formData,
        id: Date.now(),
        progress: 0,
        tasks: 0,
        completedTasks: 0,
        members: [],
      };

      setProjects((prev) => [newProject, ...prev]);

      toast.success("Project created successfully!");
    }

    setIsModalOpen(false);
    setSelectedProject(null);
  };

  // Delete project
  const handleDelete = (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"?`
    );

    if (!confirmed) return;

    setProjects((prev) =>
      prev.filter((item) => item.id !== project.id)
    );

    toast.success("Project deleted successfully!");
  };

  // Open project details
  const handleOpen = (project) => {
    navigate(`/projects/${project.id}`, {
      state: { project },
    });
  };

  return (
    <div className="min-h-screen bg-[#F6F7EB]">
      <Sidebar />

      <div className="lg:ml-64 min-h-screen">
        <Topbar />

        <main className="p-5 sm:p-7 lg:p-8">
          {/* Page heading */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <span>Workspace</span>
                <span>/</span>
                <span className="text-[#1E3B2F]">Projects</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#1E3B2F]">
                Projects
              </h1>

              <p className="text-gray-500 mt-2">
                Manage and track all your team's projects in one place.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCreate}
              className="inline-flex items-center justify-center gap-2 bg-[#1E3B2F] hover:bg-[#152B21] text-white font-semibold px-5 py-3 rounded-xl shadow-lg shadow-[#1E3B2F]/20 transition"
            >
              <Plus size={19} />
              Create Project
            </button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">{item.title}</p>

                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.iconBg}`}
                    >
                      <Icon size={20} className={item.iconColor} />
                    </div>
                  </div>

                  <h2 className="text-3xl font-bold text-[#1E3B2F] mt-4">
                    {item.value.toString().padStart(2, "0")}
                  </h2>
                </div>
              );
            })}
          </div>

          {/* Filters */}
          <div className="mb-6">
            <ProjectFilters
              search={search}
              setSearch={setSearch}
              status={status}
              setStatus={setStatus}
              view={view}
              setView={setView}
            />
          </div>

          {/* Results heading */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#1E3B2F]">
              All Projects
              <span className="text-gray-400 font-normal ml-2">
                ({filteredProjects.length})
              </span>
            </h2>
          </div>

          {/* Project cards */}
          {filteredProjects.length > 0 ? (
            <div
              className={`grid gap-5 ${
                view === "grid"
                  ? "grid-cols-1 md:grid-cols-2 2xl:grid-cols-3"
                  : "grid-cols-1"
              }`}
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onOpen={handleOpen}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center">
              <div className="w-16 h-16 bg-[#F4EAD5] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FolderOpen size={28} className="text-[#1E3B2F]" />
              </div>

              <h3 className="font-semibold text-[#1E3B2F] text-lg">
                No projects found
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Try changing your search or status filter.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setStatus("All");
                }}
                className="text-[#1E3B2F] font-semibold text-sm mt-4 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Create/Edit modal */}
      <ProjectModal
        key={selectedProject ? `edit-${selectedProject.id}` : "create"}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProject(null);
        }}
        onSave={handleSave}
        project={selectedProject}
      />
    </div>
  );
}

export default Projects;