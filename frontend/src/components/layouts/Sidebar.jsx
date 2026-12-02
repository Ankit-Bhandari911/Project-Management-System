import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  CalendarDays,
  Users,
  Settings,
  CreditCard,
  HelpCircle,
  Layers,
  ChevronDown,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/" },
      { name: "My Projects", icon: FolderKanban, path: "/projects" },
      { name: "My Tasks", icon: CheckSquare, path: "/tasks" },
      { name: "Calendar", icon: CalendarDays, path: "/calendar" },
      { name: "Team Members", icon: Users, path: "/team" },
    ],
  },
  {
    title: "PREFERENCES",
    items: [
      { name: "Settings", icon: Settings, path: "/settings" },
      { name: "Subscription", icon: CreditCard, path: "/subscription" },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-65 flex-col bg-[#1E3B2F] text-white lg:flex">
      {/* Logo */}
      <div className="flex h-19 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4EAD5] text-[#1E3B2F]">
          <Layers size={23} />
        </div>

        <span className="text-xl font-bold tracking-tight">TaskFlow</span>
      </div>

      {/* Workspace selector */}
      <div className="px-4 pt-6">
        <button className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4EAD5] text-[#1E3B2F]">
              W
            </div>

            <div className="text-left">
              <p className="text-sm font-semibold">Workspace</p>
              <p className="text-xs text-gray-400">Personal team</p>
            </div>
          </div>

          <ChevronDown size={17} className="text-gray-400" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-4 pt-8">
        {navigation.map((group) => (
          <div key={group.title}>
            <p className="mb-3 px-3 text-[11px] font-semibold tracking-widest text-gray-500">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                        isActive
                          ? "bg-[#F4EAD5] text-[#1E3B2F] shadow-lg shadow-black/10"
                          : "text-gray-400 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    <Icon size={19} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Upgrade card */}
      <div className="px-4 pb-5">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="rounded-lg bg-[#F4EAD5]/20 p-2 text-[#F4EAD5]">
              <Layers size={18} />
            </div>

            <span className="text-sm font-semibold">Upgrade Plan</span>
          </div>

          <p className="mb-3 text-xs leading-5 text-gray-400">
            Unlock more projects and powerful team features.
          </p>

          <button className="w-full rounded-lg bg-[#F4EAD5] py-2.5 text-sm font-semibold text-[#1E3B2F] hover:bg-[#F6F7EB]">
            Explore Plans
          </button>
        </div>

        <button className="mt-4 flex w-full items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white">
          <HelpCircle size={18} />
          Help & Support
        </button>
      </div>
    </aside>
  );
}
