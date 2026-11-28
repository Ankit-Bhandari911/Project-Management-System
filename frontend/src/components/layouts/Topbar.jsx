
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
} from "lucide-react";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-gray-200 bg-white px-5 sm:px-8">

      {/* Mobile menu placeholder and search */}
      <div className="flex flex-1 items-center gap-3">
        <button className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden">
          <Menu size={22} />
        </button>

        <div className="flex w-full max-w-[420px] items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 focus-within:border-indigo-400">
          <Search size={19} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search projects, tasks..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          />

          <span className="hidden rounded border border-gray-200 bg-white px-2 py-1 text-xs text-gray-400 sm:block">
            ⌘ K
          </span>
        </div>
      </div>

      {/* Right actions */}
      <div className="ml-4 flex items-center gap-3 sm:gap-5">
        <button className="relative rounded-full p-2 text-gray-500 hover:bg-gray-100">
          <Bell size={21} />

          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
        </button>

        <div className="hidden h-8 w-px bg-gray-200 sm:block" />

        <button className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            JD
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Ankit Bhandari
            </p>
            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>

          <ChevronDown size={16} className="hidden text-gray-400 sm:block" />
        </button>
      </div>
    </header>
  );
}
