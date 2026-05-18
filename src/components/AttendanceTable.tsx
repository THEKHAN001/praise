import { ChartColumnBig, Edit2, Trash2 } from "lucide-react";
import type { AttendanceRecord } from "@/types/stats";

interface AttendanceTableProps {
  records: AttendanceRecord[];
  onEdit: (record: AttendanceRecord) => void;
  onDelete: (id: string) => void;
}

export default function AttendanceTable({
  records,
  onEdit,
  onDelete,
}: AttendanceTableProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (records.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white p-5">
        <div className="flex flex-col items-center justify-center py-12">
          <div className="text-6xl mb-4">
            <ChartColumnBig />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">
            No records yet
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Add your first attendance record to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 text-[16px]">
            <th className="text-left py-3 px-4 font-bold text-gray-700">
              Date
            </th>
            <th className="text-left py-3 px-4 font-bold text-gray-700">Men</th>
            <th className="text-left py-3 px-4 font-bold text-gray-700">
              Women
            </th>
            <th className="text-left py-3 px-4 font-bold text-gray-700">
              Total
            </th>
            <th className="text-left py-3 px-4 font-bold text-gray-700">
              Notes
            </th>
            <th className="text-left py-3 px-4 font-bold text-gray-700">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr
              key={record.id}
              className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
            >
              <td className="py-3 px-4 text-[16px] text-gray-900 font-medium">
                {formatDate(record.date)}
              </td>
              <td className="py-3 px-4">
                <span className="inline-flex text-[16px] items-center gap-1 rounded-lg bg-emerald-50 px-2 py-1 text-emerald-700">
                  {record.menCount}
                </span>
              </td>
              <td className="py-3 px-4">
                <span className="inline-flex text-[16px] items-center gap-1 rounded-lg bg-rose-50 px-2 py-1 text-rose-700">
                  {record.womenCount}
                </span>
              </td>
              <td className="py-3 px-4">
                <span className="font-semibold text-[16px] text-gray-900 ">
                  {record.totalAttendance}
                </span>
              </td>
              <td className="py-3 px-4 text-gray-500 text-[16px]">
                {record.notes ? (
                  <span className="max-w-xs truncate" title={record.notes}>
                    {record.notes}
                  </span>
                ) : (
                  <span className="text-gray-400">-</span>
                )}
              </td>
              <td className="py-3 px-4">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(record)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit record"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(record.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete record"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
