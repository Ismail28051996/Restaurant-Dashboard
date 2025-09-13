"use client";
import { useState } from "react";

export default function Filters({ onFilter }) {
  const [startDate, setStartDate] = useState("2025-09-01");
  const [endDate, setEndDate] = useState("2025-09-07");

  const applyFilters = () => {
    onFilter({ startDate, endDate });
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="date"
        value={startDate}
        className="border p-2"
        onChange={(e) => setStartDate(e.target.value)}
      />
      <input
        type="date"
        value={endDate}
        className="border p-2"
        onChange={(e) => setEndDate(e.target.value)}
      />
      <button
        onClick={applyFilters}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Apply
      </button>
    </div>
  );
}
