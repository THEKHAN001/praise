import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { AttendanceChartData } from "@/types/stats";

interface AttendanceChartProps {
  data: AttendanceChartData[];
}

export default function AttendanceChart({ data }: AttendanceChartProps) {
  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-5 flex items-center justify-center h-80">
        <div className="text-center">
          <div className="text-4xl mb-2">📈</div>
          <p className="text-gray-500">No data available for chart</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Attendance Trends
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis
            dataKey="date"
            tick={{ fill: "#6B7280", fontSize: 12 }}
            stroke="#E5E7EB"
          />
          <YAxis tick={{ fill: "#6B7280", fontSize: 12 }} stroke="#E5E7EB" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
            }}
            cursor={{ stroke: "#D1D5DB" }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="men"
            stroke="#10B981"
            strokeWidth={2}
            dot={{ fill: "#10B981", r: 3 }}
            name="Men"
          />
          <Line
            type="monotone"
            dataKey="women"
            stroke="#EF4444"
            strokeWidth={2}
            dot={{ fill: "#EF4444", r: 3 }}
            name="Women"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
