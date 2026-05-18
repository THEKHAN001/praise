import { useState, useEffect } from "react";
import type { AttendanceRecord } from "@/types/stats";

interface AttendanceFormProps {
  onSubmit: (record: Omit<AttendanceRecord, "id" | "totalAttendance">) => void;
  existingDates: string[];
  initialRecord?: AttendanceRecord;
}

export default function AttendanceForm({
  onSubmit,
  existingDates,
  initialRecord,
}: AttendanceFormProps) {
  const [formData, setFormData] = useState({
    date: initialRecord?.date || "",
    menCount: initialRecord?.menCount || 0,
    womenCount: initialRecord?.womenCount || 0,
    notes: initialRecord?.notes || "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "menCount" || name === "womenCount"
          ? Math.max(0, parseInt(value) || 0)
          : value,
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    const dateExists = existingDates.some(
      (d) => d === formData.date && d !== initialRecord?.date,
    );
    if (dateExists) {
      newErrors.date = "Attendance for this date already exists";
    }

    if (formData.menCount < 0) {
      newErrors.menCount = "Men count cannot be negative";
    }

    if (formData.womenCount < 0) {
      newErrors.womenCount = "Women count cannot be negative";
    }

    if (formData.menCount === 0 && formData.womenCount === 0) {
      newErrors.total = "At least one attendance must be recorded";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit({
      date: formData.date,
      menCount: formData.menCount,
      womenCount: formData.womenCount,
      notes: formData.notes,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="date"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Date
        </label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className={`w-full px-3 py-2 rounded-lg border ${
            errors.date
              ? "border-red-300 bg-red-50"
              : "border-gray-300 bg-white"
          } text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500`}
        />
        {errors.date && (
          <p className="mt-1 text-xs text-red-600">{errors.date}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="menCount"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Men Count
          </label>
          <input
            type="number"
            id="menCount"
            name="menCount"
            min="0"
            value={formData.menCount}
            onChange={handleChange}
            className={`w-full px-3 py-2 rounded-lg border ${
              errors.menCount
                ? "border-red-300 bg-red-50"
                : "border-gray-300 bg-white"
            } text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500`}
          />
          {errors.menCount && (
            <p className="mt-1 text-xs text-red-600">{errors.menCount}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="womenCount"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Women Count
          </label>
          <input
            type="number"
            id="womenCount"
            name="womenCount"
            min="0"
            value={formData.womenCount}
            onChange={handleChange}
            className={`w-full px-3 py-2 rounded-lg border ${
              errors.womenCount
                ? "border-red-300 bg-red-50"
                : "border-gray-300 bg-white"
            } text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500`}
          />
          {errors.womenCount && (
            <p className="mt-1 text-xs text-red-600">{errors.womenCount}</p>
          )}
        </div>
      </div>

      {errors.total && (
        <p className="text-xs text-red-600 bg-red-50 p-2 rounded-lg">
          {errors.total}
        </p>
      )}

      <div>
        <label
          htmlFor="notes"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Notes (Optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Add notes about this attendance record..."
          className="w-full px-3 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
      >
        {initialRecord ? "Update Attendance" : "Add Attendance"}
      </button>
    </form>
  );
}
