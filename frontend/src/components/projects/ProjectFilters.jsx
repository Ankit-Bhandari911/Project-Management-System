import { Search, SlidersHorizontal, LayoutGrid, List } from "lucide-react";

function ProjectFilters({
  search,
  setSearch,
  status,
  setStatus,
  view,
  setView,
}) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
      <div className="relative w-full xl:max-w-sm">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects..."
          className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#7562D9]"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <SlidersHorizontal
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="pl-9 pr-9 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 outline-none focus:border-[#7562D9] appearance-none"
          >
            <option value="All">All statuses</option>
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>

        <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1">
          <button
            type="button"
            onClick={() => setView("grid")}
            aria-label="Grid view"
            className={`p-2 rounded-lg ${
              view === "grid"
                ? "bg-[#7562D9] text-white"
                : "text-gray-400 hover:bg-gray-50"
            }`}
          >
            <LayoutGrid size={18} />
          </button>

          <button
            type="button"
            onClick={() => setView("list")}
            aria-label="List view"
            className={`p-2 rounded-lg ${
              view === "list"
                ? "bg-[#7562D9] text-white"
                : "text-gray-400 hover:bg-gray-50"
            }`}
          >
            <List size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProjectFilters;