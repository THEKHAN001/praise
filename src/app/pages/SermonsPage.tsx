import { sermons } from "@/data/mockData";
import {
  Bookmark,
  Edit,
  Filter,
  Play,
  Share2,
  Trash2,
  Upload,
} from "lucide-react";

export default function SermonsPage() {
  return (
    <div className="space-y-6 p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Sermon Library</h1>

          <p className="mt-1 text-gray-500">
            Manage and archive the spiritual teachings of VBCI.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-medium shadow-sm hover:bg-gray-50">
            <Filter className="h-4 w-4" />
            Advanced Filters
          </button>

          <button className="flex items-center gap-2 rounded-xl bg-blue-900 px-4 py-3 text-sm font-medium text-white hover:bg-blue-800">
            <Upload className="h-4 w-4" />
            Upload Sermon
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Featured Sermon */}
        <div className="overflow-hidden rounded-3xl border bg-white shadow-sm xl:col-span-2">
          <div className="grid h-full grid-cols-1 lg:grid-cols-2">
            {/* Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1519491050282-cf00c82424b4?q=80&w=1200&auto=format&fit=crop"
                alt="Featured Sermon"
                className="h-full w-full object-cover"
              />

              <div className="absolute bottom-4 left-4 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">
                FEATURED TODAY
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center p-8">
              <h2 className="text-4xl font-bold leading-tight text-blue-900">
                The Architecture
                <br />
                of Faith
              </h2>

              <p className="mt-5 text-gray-600">
                Join Bishop Nathan Osei in this transformative session as we
                explore the foundational principles of unwavering faith.
              </p>

              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <div>Bishop Nathan Osei</div>
                <div>Sunday, Oct 22, 2023</div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <button className="flex items-center gap-2 rounded-xl bg-blue-900 px-6 py-3 text-sm font-medium text-white hover:bg-blue-800">
                  <Play className="h-4 w-4 fill-white" />
                  Play Sermon
                </button>

                <button className="flex h-12 w-12 items-center justify-center rounded-xl border hover:bg-gray-50">
                  <Bookmark className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Reach Card */}
          <div className="rounded-3xl bg-blue-900 p-8 text-white shadow-lg">
            <p className="text-sm uppercase tracking-widest text-blue-200">
              Total Library Reach
            </p>

            <h2 className="mt-4 text-6xl font-bold">12,482</h2>

            <p className="mt-4 text-blue-100">Downloads & streams this month</p>
          </div>

          {/* Categories */}
          <div className="rounded-3xl border bg-white p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">
              Popular Categories
            </h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {["Faith", "Grace", "Leadership", "Marriage", "Prophecy"].map(
                (category) => (
                  <span
                    key={category}
                    className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-blue-900"
                  >
                    #{category}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Uploads */}
      <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
        {/* Table Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Uploads
          </h3>

          <p className="text-sm text-gray-500">Showing 1-10 of 124</p>
        </div>

        {/* Table */}
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr className="text-left text-sm font-semibold text-gray-700">
              <th className="px-6 py-4">Title & Media Preview</th>

              <th className="px-6 py-4">Preacher</th>

              <th className="px-6 py-4">Date</th>

              <th className="px-6 py-4">Category</th>

              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {sermons.map((sermon) => (
              <tr key={sermon.title} className="border-t text-sm">
                {/* Sermon Info */}
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-28 overflow-hidden rounded-xl">
                      <img
                        src={sermon.image}
                        alt={sermon.title}
                        className="h-full w-full object-cover"
                      />

                      <div className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] text-white">
                        {sermon.duration}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {sermon.title}
                      </h4>

                      <p className="mt-1 text-xs text-gray-500">
                        Audio Available
                      </p>
                    </div>
                  </div>
                </td>

                {/* Preacher */}
                <td className="px-6 py-5 text-gray-700">{sermon.preacher}</td>

                {/* Date */}
                <td className="px-6 py-5 text-gray-500">{sermon.date}</td>

                {/* Category */}
                <td className="px-6 py-5">
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                    {sermon.category}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-6 py-5">
                  <div className="flex items-center justify-end gap-3">
                    <button className="text-gray-500 hover:text-gray-900">
                      <Edit className="h-4 w-4" />
                    </button>

                    <button className="text-gray-500 hover:text-gray-900">
                      <Share2 className="h-4 w-4" />
                    </button>

                    <button className="text-gray-500 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}
        <div className="flex items-center justify-between border-t px-6 py-5">
          <button className="rounded-xl border px-5 py-2 text-sm font-medium hover:bg-gray-50">
            Previous
          </button>

          <div className="flex items-center gap-3">
            <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900 text-sm font-medium text-white">
              1
            </button>

            <button className="text-sm font-medium text-gray-600">2</button>

            <button className="text-sm font-medium text-gray-600">3</button>

            <span className="text-gray-400">...</span>

            <button className="text-sm font-medium text-gray-600">12</button>
          </div>

          <button className="rounded-xl border px-5 py-2 text-sm font-medium hover:bg-gray-50">
            Next
          </button>
        </div>
      </div>

      {/* Floating Player */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4 rounded-2xl border bg-white p-4 shadow-2xl">
        <img
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1200&auto=format&fit=crop"
          alt="Current Sermon"
          className="h-14 w-14 rounded-xl object-cover"
        />

        <div>
          <h4 className="max-w-40 truncate text-sm font-semibold text-gray-900">
            The Architecture of Faith
          </h4>

          <p className="text-xs text-gray-500">Bishop Nathan Osei</p>
        </div>

        <button className="rounded-full bg-blue-900 p-3 text-white">
          <Play className="h-4 w-4 fill-white" />
        </button>
      </div>
    </div>
  );
}
