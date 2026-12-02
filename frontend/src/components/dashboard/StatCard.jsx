
export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor,
  iconBg,
  positive = true,
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <div className={`rounded-xl p-3 ${iconBg}`}>
          <Icon size={21} className={iconColor} />
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-[#1E3B2F]">
          {value}
        </h2>

        <span
          className={`mb-1 text-xs font-semibold ${
            positive ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {change}
        </span>
      </div>

      <p className="mt-2 text-xs text-gray-400">
        Compared to last month
      </p>
    </div>
  );
}
