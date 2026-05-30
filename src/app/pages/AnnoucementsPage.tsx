import StatCard from "@/components/StatsCard";
import { announcements, mockAnnoucements } from "@/data/mockData";

import { Calendar, Clock3, Edit, Plus, Trash2 } from "lucide-react";
import Tag from "@/components/ui/Tag";

const announcementStats = [
  {
    label: "Active Broadcasts",
    icon: "Send" as const,
    color: "blue" as const,
  },
  {
    label: "Engagement Rate",
    icon: "Eye" as const,
    color: "purple" as const,
  },
  {
    label: "Scheduled Next",
    icon: "Clock" as const,
    color: "amber" as const,
  },
];

export default function AnnoucementsPage() {
  return (
    <div className="space-y-6 p-4">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Announcements</h1>

          <p className="mt-2 text-gray-500">
            Manage and broadcast communications to your congregation.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-blue-900 px-5 py-3 text-sm font-medium text-white hover:bg-blue-800">
          <Plus className="h-4 w-4" />
          Create Announcement
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-flow-col auto-cols-fr">
        {announcementStats.map((card, index) => (
          <StatCard key={card.label} {...card} {...mockAnnoucements[index]} />
        ))}
      </div>

      {/* Announcement Cards */}
      <div className="space-y-5">
        {announcements.map((announcement) => {
          const Icon = announcement.icon;

          return (
            <div
              key={announcement.title}
              className={`rounded-3xl border p-6 shadow-sm transition ${
                announcement.highlighted
                  ? "border-blue-200 bg-blue-50"
                  : "bg-white"
              }`}
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                {/* Left */}
                <div className="flex gap-5">
                  {/* Icon */}
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${announcement.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Content */}
                  <div>
                    <h2
                      className={`text-3xl font-bold ${
                        announcement.highlighted
                          ? "text-blue-900"
                          : "text-gray-900"
                      }`}
                    >
                      {announcement.title}
                    </h2>

                    <p
                      className={`mt-3 max-w-4xl leading-relaxed ${
                        announcement.highlighted
                          ? "text-blue-800"
                          : "text-gray-600"
                      }`}
                    >
                      {announcement.description}
                    </p>

                    {/* Footer */}
                    <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {announcement.date}
                      </div>

                      {announcement.author && (
                        <div className="flex items-center gap-2">
                          <Clock3 className="h-4 w-4" />
                          {announcement.author}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-3">
                  <Tag className="bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {announcement.tag}
                  </Tag>

                  <button className="text-gray-500 hover:text-gray-900">
                    <Edit className="h-5 w-5" />
                  </button>

                  <button className="text-gray-500 hover:text-red-600">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex flex-col items-center justify-center gap-5 py-6">
        <p className="text-sm text-gray-500">Showing 4 of 12 announcements</p>

        <div className="flex items-center gap-3">
          <button className="flex h-10 w-10 items-center justify-center rounded-xl border bg-white hover:bg-gray-50">
            ←
          </button>

          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900 text-sm font-medium text-white">
            1
          </button>

          <button className="flex h-10 w-10 items-center justify-center rounded-xl border bg-white text-sm font-medium hover:bg-gray-50">
            2
          </button>

          <button className="flex h-10 w-10 items-center justify-center rounded-xl border bg-white text-sm font-medium hover:bg-gray-50">
            3
          </button>

          <button className="flex h-10 w-10 items-center justify-center rounded-xl border bg-white hover:bg-gray-50">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
