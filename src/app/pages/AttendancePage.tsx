import { useState } from "react";
import { Plus, Download } from "lucide-react";
import AttendanceStats from "../../components/AttendanceStats";
import AttendanceTable from "../../components/AttendanceTable";
import AttendanceForm from "../../components/AttendanceForm";
import AttendanceChart from "../../components/AttendanceChart";
import EditAttendanceModal from "../../components/EditAttendanceModal";
import TimeframeFilter, {
  filterRecordsByTimeframe,
} from "../../components/TimeframeFilter";
import { attendanceRecords } from "../../data/mockData";
import type { AttendanceRecord } from "../../types/stats";

type TimeframeType = "7d" | "30d" | "3m" | "6m" | "1y" | "all";

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>(attendanceRecords);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] =
    useState<TimeframeType>("30d");
  const [editingRecord, setEditingRecord] = useState<AttendanceRecord | null>(
    null,
  );
  const [showEditModal, setShowEditModal] = useState(false);

  const handleAddAttendance = (
    data: Omit<AttendanceRecord, "id" | "totalAttendance">,
  ) => {
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      ...data,
      totalAttendance: data.menCount + data.womenCount,
    };

    setRecords((prev) => [...prev, newRecord]);
    setShowAddForm(false);
  };

  const handleEditAttendance = (record: AttendanceRecord) => {
    setEditingRecord(record);
    setShowEditModal(true);
  };

  const handleUpdateAttendance = (
    id: string,
    data: Omit<AttendanceRecord, "id" | "totalAttendance">,
  ) => {
    setRecords((prev) =>
      prev.map((record) =>
        record.id === id
          ? {
              ...record,
              ...data,
              totalAttendance: data.menCount + data.womenCount,
            }
          : record,
      ),
    );
  };

  const handleDeleteAttendance = (id: string) => {
    if (confirm("Are you sure you want to delete this attendance record?")) {
      setRecords((prev) => prev.filter((record) => record.id !== id));
    }
  };

  const existingDates = records.map((r) => r.date);
  const chartData = filterRecordsByTimeframe(records, selectedTimeframe);

  return (
    <div className="min-h-screen bg-[#F5F7FB] px-6 py-5">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827]">Attendance</h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Track and manage church attendance by gender
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {}}
            className="border-2 border-[#C5C5D3] px-4 py-2 text-sm font-medium rounded-lg hover:bg-[#f0f0f0] transition-colors flex items-center gap-2"
          >
            <Download size={16} />
            Export Report
          </button>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-[#163E9F] px-4 py-2 text-sm font-medium text-white rounded-lg hover:bg-[#12327F] transition-colors flex items-center gap-2"
          >
            <Plus size={16} />
            Add Attendance
          </button>
        </div>
      </div>

      <div className="mb-6">
        <AttendanceStats records={records} />
      </div>

      {showAddForm && (
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            New Attendance Record
          </h3>
          <AttendanceForm
            onSubmit={handleAddAttendance}
            existingDates={existingDates}
          />
        </div>
      )}

      <div className="space-y-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 h-fit">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Time Period
          </h3>
          <TimeframeFilter
            selectedTimeframe={selectedTimeframe}
            onTimeframeChange={setSelectedTimeframe}
          />
        </div>

        <div className="lg:col-span-2">
          <AttendanceTable
            records={[...records].sort(
              (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
            )}
            onEdit={handleEditAttendance}
            onDelete={handleDeleteAttendance}
          />
        </div>
      </div>

      <div className="mt-6">
        <AttendanceChart data={chartData} />
      </div>

      {editingRecord && (
        <EditAttendanceModal
          isOpen={showEditModal}
          record={editingRecord}
          existingDates={existingDates}
          onClose={() => setShowEditModal(false)}
          onUpdate={handleUpdateAttendance}
        />
      )}
    </div>
  );
}
