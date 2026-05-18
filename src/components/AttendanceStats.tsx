import { Users, UserCheck, Users2 } from "lucide-react";
import type { AttendanceRecord } from "@/types/stats";

interface AttendanceStatsProps {
  records: AttendanceRecord[];
}

export default function AttendanceStats({ records }: AttendanceStatsProps) {
  const totalAttendance = records.reduce(
    (sum, r) => sum + r.totalAttendance,
    0,
  );
  const totalMen = records.reduce((sum, r) => sum + r.menCount, 0);
  const totalWomen = records.reduce((sum, r) => sum + r.womenCount, 0);
  const avgAttendance =
    records.length > 0 ? Math.round(totalAttendance / records.length) : 0;

  const stats = [
    {
      label: "Total Attendance",
      value: totalAttendance.toLocaleString(),
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      label: "Men",
      value: totalMen.toLocaleString(),
      icon: UserCheck,
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      label: "Women",
      value: totalWomen.toLocaleString(),
      icon: Users2,
      color: "text-rose-500",
      bgColor: "bg-rose-50",
    },
    {
      label: "Average",
      value: avgAttendance.toLocaleString(),
      icon: UserCheck,
      color: "text-violet-500",
      bgColor: "bg-violet-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="rounded-2xl border border-gray-100 bg-white p-5 flex flex-col gap-3"
          >
            <div className="flex items-center gap-2">
              <div className={`rounded-lg ${stat.bgColor} p-2`}>
                <Icon size={18} className={stat.color} />
              </div>
              <span className="text-sm text-gray-500">{stat.label}</span>
            </div>
            <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
          </div>
        );
      })}
    </div>
  );
}
