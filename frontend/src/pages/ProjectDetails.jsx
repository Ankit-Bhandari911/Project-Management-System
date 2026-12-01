import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Users,
  ListTodo,
  Plus,
} from "lucide-react";

import Sidebar from "../components/layouts/Sidebar";
import Topbar from "../components/layouts/Topbar";
import TaskItem from "../components/tasks/TaskItem";
import TaskModal from "../components/tasks/TaskModal";

import { initialProjects } from "../data/mockData";

function ProjectDetails() {
  const { id } = useParams();
  const location = useLocation();

  const project =
    location.state?.project ||
    initialProjects.find((item) => String(item.id) === id);

  const [tasks, setTasks] = useState(project?.taskItems || []);

  const [hasManagedTasks, setHasManagedTasks] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FC] p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#202438]">
            Project not found
          </h1>

          <Link
            to="/projects"
            className="inline-block mt-4 text-[#7562D9] font-semibold"
          >
            Back to projects
          </Link>
        </div>
      </div>
    );
  }

  // Calculate task statistics
  const completedCount = tasks.filter((task) => task.completed).length;

  const totalTasks = hasManagedTasks ? tasks.length : project.tasks || 0;

  const completedTasks = hasManagedTasks
    ? completedCount
    : project.completedTasks || 0;

  const progress = hasManagedTasks
    ? totalTasks === 0
      ? 0
      : Math.round((completedCount / totalTasks) * 100)
    : project.progress || 0;

  // Add a new task
  const handleAddTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
    setHasManagedTasks(true);
  };

  // Complete or uncomplete a task
  const handleToggleTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );

    setHasManagedTasks(true);
  };

  // Delete a task
  const handleDeleteTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId),
    );

    setHasManagedTasks(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC]">
      <Sidebar />

      <div className="lg:ml-64 min-h-screen">
        <Topbar />

        <main className="p-5 sm:p-7 lg:p-8">
          {/* Back button */}
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#7562D9] mb-6"
          >
            <ArrowLeft size={17} />
            Back to projects
          </Link>

          {/* Project overview */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: `${project.color}20`,
                  }}
                >
                  <div
                    className="w-5 h-5 rounded-md"
                    style={{
                      backgroundColor: project.color,
                    }}
                  />
                </div>

                <div>
                  <span className="text-xs font-semibold text-[#7562D9]">
                    PROJECT DETAILS
                  </span>

                  <h1 className="text-2xl sm:text-3xl font-bold text-[#202438] mt-1">
                    {project.name}
                  </h1>

                  <p className="text-gray-500 mt-2 max-w-2xl">
                    {project.description}
                  </p>
                </div>
              </div>

              <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-purple-50 text-[#7562D9] whitespace-nowrap">
                {project.status}
              </span>
            </div>

            {/* Project statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-9">
              <div className="rounded-xl bg-gray-50 p-5">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <ListTodo size={17} />
                  Total tasks
                </div>

                <p className="text-2xl font-bold text-[#202438] mt-3">
                  {totalTasks}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-5">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <CheckCircle2 size={17} />
                  Completed tasks
                </div>

                <p className="text-2xl font-bold text-[#202438] mt-3">
                  {completedTasks}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-5">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Clock3 size={17} />
                  Progress
                </div>

                <p className="text-2xl font-bold text-[#202438] mt-3">
                  {progress}%
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-8">
              <div className="flex justify-between text-sm mb-3">
                <span className="font-semibold text-[#202438]">
                  Project progress
                </span>

                <span className="text-gray-500">{progress}%</span>
              </div>

              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progress}%`,
                    backgroundColor: project.color,
                  }}
                />
              </div>
            </div>

            {/* Project dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 pt-7 border-t border-gray-100">
              <div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <CalendarDays size={17} />
                  Start date
                </div>

                <p className="font-semibold text-[#202438] mt-2">
                  {project.startDate || "Not set"}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <CalendarDays size={17} />
                  Due date
                </div>

                <p className="font-semibold text-[#202438] mt-2">
                  {project.dueDate || "Not set"}
                </p>
              </div>
            </div>

            {/* Project members */}
            <div className="mt-8 pt-7 border-t border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <Users size={18} className="text-gray-500" />

                <h2 className="font-semibold text-[#202438]">
                  Project members
                </h2>
              </div>

              {project.members?.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {project.members.map((member, index) => (
                    <div
                      key={`${member.initials}-${index}`}
                      className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2"
                    >
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-gray-700"
                        style={{
                          backgroundColor: member.color,
                        }}
                      >
                        {member.initials}
                      </div>

                      <span className="text-sm font-medium text-gray-700">
                        {member.name}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400">
                  No members assigned yet.
                </p>
              )}
            </div>
          </div>

          {/* Task management section */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm mt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#202438]">
                  Project Tasks
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Manage and track your project tasks.
                </p>
              </div>

              <button
                onClick={() => setIsTaskModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-[#7562D9] hover:bg-[#6551C7] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition"
              >
                <Plus size={18} />
                Add Task
              </button>
            </div>

            {/* Task list */}
            {tasks.length > 0 ? (
              <div className="space-y-3">
                {tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleToggleTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <div className="w-14 h-14 rounded-full bg-purple-100 text-[#7562D9] flex items-center justify-center mx-auto mb-4">
                  <ListTodo size={25} />
                </div>

                <h3 className="font-semibold text-[#202438]">No tasks yet</h3>

                <p className="text-sm text-gray-500 mt-2">
                  Start organizing your project by adding your first task.
                </p>

                <button
                  onClick={() => setIsTaskModalOpen(true)}
                  className="mt-5 text-sm font-semibold text-[#7562D9] hover:text-purple-800"
                >
                  + Create your first task
                </button>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Add Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleAddTask}
      />
    </div>
  );
}

export default ProjectDetails;
