import type { AttendanceChartData } from "@/types/stats";
import type { AttendanceRecord } from "@/types/stats";

type TimeframeType = "7d" | "30d" | "3m" | "6m" | "1y" | "all";

interface TimeframeFilterProps {
  selectedTimeframe: TimeframeType;
  onTimeframeChange: (timeframe: TimeframeType) => void;
}

export default function TimeframeFilter({
  selectedTimeframe,
  onTimeframeChange,
}: TimeframeFilterProps) {
  const options: { value: TimeframeType; label: string }[] = [
    { value: "7d", label: "Last 7 Days" },
    { value: "30d", label: "Last 30 Days" },
    { value: "3m", label: "Last 3 Months" },
    { value: "6m", label: "Last 6 Months" },
    { value: "1y", label: "Last 1 Year" },
    { value: "all", label: "All Time" },
  ];

  return (
    <div className="flex gap-1.5">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onTimeframeChange(option.value)}
          className={`px-4 w-full py-2 rounded-lg cursor-pointer font-medium transition-colors ${
            selectedTimeframe === option.value
              ? "bg-blue-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-blue-100"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function filterRecordsByTimeframe(
  records: AttendanceRecord[],
  timeframe: TimeframeType,
): AttendanceChartData[] {
  const now = new Date();
  let startDate = new Date();

  switch (timeframe) {
    case "7d":
      startDate.setDate(now.getDate() - 7);
      break;
    case "30d":
      startDate.setDate(now.getDate() - 30);
      break;
    case "3m":
      startDate.setMonth(now.getMonth() - 3);
      break;
    case "6m":
      startDate.setMonth(now.getMonth() - 6);
      break;
    case "1y":
      startDate.setFullYear(now.getFullYear() - 1);
      break;
    case "all":
      startDate = new Date(0);
      break;
  }

  return records
    .filter((record) => new Date(record.date) >= startDate)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((record) => ({
      date: new Date(record.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      men: record.menCount,
      women: record.womenCount,
      total: record.totalAttendance,
    }));
}
