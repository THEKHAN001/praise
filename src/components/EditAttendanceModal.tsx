import { X } from "lucide-react";
import AttendanceForm from "./AttendanceForm";
import type { AttendanceRecord } from "@/types/stats";

interface EditAttendanceModalProps {
  isOpen: boolean;
  record: AttendanceRecord;
  existingDates: string[];
  onClose: () => void;
  onUpdate: (
    id: string,
    data: Omit<AttendanceRecord, "id" | "totalAttendance">,
  ) => void;
}

export default function EditAttendanceModal({
  isOpen,
  record,
  existingDates,
  onClose,
  onUpdate,
}: EditAttendanceModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (
    data: Omit<AttendanceRecord, "id" | "totalAttendance">,
  ) => {
    onUpdate(record.id, data);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Edit Attendance
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <AttendanceForm
          onSubmit={handleSubmit}
          existingDates={existingDates}
          initialRecord={record}
        />
      </div>
    </div>
  );
}
