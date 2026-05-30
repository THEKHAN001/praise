import StatCard from "@/components/StatsCard";
import { cellGroups, mockGroups } from "@/data/mockData";

import { Clock3, MapPin, MoreVertical, Plus, User, Users } from "lucide-react";

const groupStats = [
  {
    label: "Total Groups",
    icon: "Users2" as const,
    color: "blue" as const,
  },
  {
    label: "Active Members",
    icon: "UserCheck" as const,
    color: "blue" as const,
  },
  {
    label: "New Conversions",
    icon: "Sparkles" as const,
    color: "purple" as const,
  },
  {
    label: "Upcoming Meetings",
    icon: "CalendarDays" as const,
    color: "amber" as const,
  },
];

export default function CellGroupsPage() {
  return (
    <div className="space-y-6 p-4">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Cell Groups</h1>

          <p className="mt-2 max-w-2xl text-gray-500">
            Manage and monitor the growth of your spiritual community hubs.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-medium shadow-sm hover:bg-gray-50">
            <MapPin className="h-4 w-4" />
            All Locations
          </button>

          <button className="flex items-center gap-2 rounded-xl bg-blue-900 px-5 py-3 text-sm font-medium text-white hover:bg-blue-800">
            <Plus className="h-4 w-4" />
            Add Cell Group
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-flow-col auto-cols-fr">
        {groupStats.map((card, index) => (
          <StatCard key={card.label} {...card} {...mockGroups[index]} />
        ))}
      </div>

      {/* Cell Groups Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cellGroups.map((group) => (
          <div
            key={group.name}
            className="overflow-hidden rounded-3xl border bg-white shadow-sm"
          >
            {/* Image */}
            <div className="relative h-48">
              <img
                src={group.image}
                alt={group.name}
                className="h-full w-full object-cover"
              />

              <div
                className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white ${
                  group.status === "Active" ? "bg-violet-600" : "bg-gray-500"
                }`}
              >
                {group.status}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Top */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {group.name}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">{group.location}</p>
                </div>

                <button className="rounded-lg p-2 hover:bg-gray-100">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>

              {/* Details */}
              <div className="mt-6 space-y-5">
                {/* Leader */}
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-violet-100 p-2 text-violet-700">
                    <User className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Leader
                    </p>

                    <p className="font-medium text-gray-900">{group.leader}</p>
                  </div>
                </div>

                {/* Members */}
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-violet-100 p-2 text-violet-700">
                    <Users className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Members
                    </p>

                    <p className="font-medium text-gray-900">{group.members}</p>
                  </div>
                </div>

                {/* Meeting */}
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-violet-100 p-2 text-violet-700">
                    <Clock3 className="h-4 w-4" />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Meeting Time
                    </p>

                    <p className="font-medium text-gray-900">{group.meeting}</p>
                  </div>
                </div>
              </div>

              {/* Button */}
              <button className="mt-8 w-full rounded-xl border px-4 py-3 text-sm font-medium text-blue-900 hover:bg-gray-50">
                View Cell Details
              </button>
            </div>
          </div>
        ))}

        {/* Create New Cell */}
        <div className="flex min-h-130 flex-col items-center justify-center rounded-3xl border-2 border-dashed bg-gray-50 p-10 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-200">
            <Plus className="h-10 w-10 text-gray-500" />
          </div>

          <h2 className="mt-8 text-3xl font-bold text-gray-900">
            Create New Cell
          </h2>

          <p className="mt-3 max-w-xs text-gray-500">
            Establish a new spiritual hub for church growth.
          </p>
        </div>
      </div>
    </div>
  );
}
