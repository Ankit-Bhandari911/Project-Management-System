
import { Clock } from "lucide-react";

export default function ActivityFeed({ activities }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="mb-5">
        <h3 className="font-semibold text-gray-800">
          Recent Activity
        </h3>
        <p className="mt-1 text-xs text-gray-400">
          What's happening in your workspace
        </p>
      </div>

      <div className="space-y-5">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${activity.color}`}
            >
              {activity.initials}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm leading-5 text-gray-700">
                <span className="font-semibold text-gray-900">
                  {activity.user}
                </span>{" "}
                {activity.action}{" "}
                <span className="font-semibold text-gray-900">
                  {activity.target}
                </span>
              </p>

              <div className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                <Clock size={12} />
                {activity.time}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-6 w-full rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50">
        View all activity
      </button>
    </div>
  );
}
