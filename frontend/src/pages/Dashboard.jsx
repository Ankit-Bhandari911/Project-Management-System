import {
  FolderKanban,
  CheckCircle2,
  Clock3,
  Users,
  Plus,
  ArrowUpRight,
} from "lucide-react";

import Sidebar from "../components/layouts/sidebar";
import Topbar from "../components/layouts/Topbar";

import StatCard from "../components/dashboard/Statcard";
import ProjectCard from "../components/dashboard/ProjectCard";
import TaskList from "../components/dashboard/TaskList";
import ActivityFeed from "../components/dashboard/ActivityFeed";

// Dashboard statistics
const stats = [
  {
    title: "Total Projects",
    value: "12",
    change: "+12%",
    icon: FolderKanban,
    iconColor: "text-indigo-600",
    iconBg: "bg-indigo-50",
  },
  {
    title: "Active Tasks",
    value: "24",
    change: "+8.5%",
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
  },
  {
    title: "Pending Tasks",
    value: "08",
    change: "-2.4%",
    icon: Clock3,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-50",
    positive: false,
  },
  {
    title: "Team Members",
    value: "08",
    change: "+4.2%",
    icon: Users,
    iconColor: "text-pink-600",
    iconBg: "bg-pink-50",
  },
];

// Sample projects
const projects = [
  {
    name: "Website Redesign",
    description: "Design & Development",
    progress: 75,
    status: "In Progress",
    color: "#7562D9",
    dueDate: "Dec 10, 2026",
    members: [
      {
        name: "John Doe",
        initials: "JD",
        bg: "#E0E7FF",
        text: "#4338CA",
      },
      {
        name: "Sarah",
        initials: "SA",
        bg: "#FCE7F3",
        text: "#BE185D",
      },
      {
        name: "Mike",
        initials: "MK",
        bg: "#D1FAE5",
        text: "#047857",
      },
    ],
  },
  {
    name: "Mobile Application",
    description: "Mobile App Development",
    progress: 45,
    status: "In Progress",
    color: "#0D9488",
    dueDate: "Dec 18, 2026",
    members: [
      {
        name: "Alex",
        initials: "AL",
        bg: "#FEF3C7",
        text: "#92400E",
      },
      {
        name: "Ankit",
        initials: "JD",
        bg: "#E0E7FF",
        text: "#4338CA",
      },
    ],
  },
  {
    name: "Marketing Campaign",
    description: "Marketing & Branding",
    progress: 100,
    status: "Completed",
    color: "#D97706",
    dueDate: "Nov 20, 2026",
    members: [
      {
        name: "Sarah",
        initials: "SA",
        bg: "#FCE7F3",
        text: "#BE185D",
      },
      {
        name: "Mike",
        initials: "MK",
        bg: "#D1FAE5",
        text: "#047857",
      },
    ],
  },
];

// Sample tasks
const tasks = [
  {
    id: 1,
    title: "Create homepage wireframe",
    project: "Website Redesign",
    priority: "High",
    dueDate: "Dec 02",
    completed: false,
  },
  {
    id: 2,
    title: "Implement authentication",
    project: "Mobile Application",
    priority: "High",
    dueDate: "Dec 04",
    completed: false,
  },
  {
    id: 3,
    title: "Design dashboard UI",
    project: "Website Redesign",
    priority: "Medium",
    dueDate: "Dec 05",
    completed: false,
  },
  {
    id: 4,
    title: "Update brand guidelines",
    project: "Marketing Campaign",
    priority: "Low",
    dueDate: "Nov 25",
    completed: true,
  },
];

// Sample activity
const activities = [
  {
    id: 1,
    user: "Sarah Adams",
    action: "created a new project",
    target: "Website Redesign",
    time: "10 minutes ago",
    initials: "SA",
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: 2,
    user: "Mike Johnson",
    action: "completed a task in",
    target: "Mobile Application",
    time: "1 hour ago",
    initials: "MJ",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 3,
    user: "John Doe",
    action: "assigned a task to",
    target: "Sarah Adams",
    time: "3 hours ago",
    initials: "JD",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    id: 4,
    user: "Alex Smith",
    action: "updated the deadline of",
    target: "Marketing Campaign",
    time: "Yesterday",
    initials: "AS",
    color: "bg-amber-100 text-amber-600",
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F8F9FC]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="min-h-screen lg:ml-[260px]">
        {/* Top navigation */}
        <Topbar />

        <main className="mx-auto max-w-[1600px] space-y-8 p-5 sm:p-8">
          {/* Welcome section */}
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-[#7562D9]">OVERVIEW</p>

              <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#202438] sm:text-3xl">
                Welcome back, Ankit Bhandari!
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Here's what's happening with your projects today.
              </p>
            </div>

            <button className="flex items-center justify-center gap-2 rounded-xl bg-[#7562D9] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-[#6652CC]">
              <Plus size={19} />
              Create Project
            </button>
          </section>

          {/* Statistics */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-bold text-[#202438]">
                Workspace Overview
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Here's a summary of your workspace.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <StatCard key={stat.title} {...stat} />
              ))}
            </div>
          </section>

          {/* Projects */}
          <section>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#202438]">
                  Recent Projects
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Track your ongoing projects.
                </p>
              </div>

              <button className="flex items-center gap-1 text-sm font-semibold text-[#7562D9] hover:text-indigo-800">
                View all
                <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.name} {...project} />
              ))}
            </div>
          </section>

          {/* Tasks and Activity */}
          <section>
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.7fr_1fr]">
              <div>
                <TaskList tasks={tasks} />
              </div>

              <div>
                <ActivityFeed activities={activities} />
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-gray-200 py-5 text-center text-xs text-gray-400">
            © 2026 TaskFlow. All rights reserved.
          </footer>
        </main>
      </div>
    </div>
  );
}
