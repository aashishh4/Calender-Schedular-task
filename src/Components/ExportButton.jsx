import React from "react";
import { useSchedule } from "../Context/ScheduleContext";
import { buildOverview } from "../utils/scheduler";

const ExportButton = () => {
  const { schedule } = useSchedule();

  const exportToExcel = async () => {
    if (!Object.keys(schedule).length) return alert("No schedule to export");
    const XLSX = await import("xlsx");

    const wb = XLSX.utils.book_new();

    // 1) Overview
    const overview = buildOverview(schedule);
    const overviewRows = [];
    Object.keys(overview).forEach((date) => {
      const item = overview[date];
      const base = {
        Date: date,
        Total: item.total,
        Present: item.present,
        Absent: item.absent,
        Late: item.late,
      };
      Object.entries(item.byClass).forEach(([cls, count]) => {
        base[cls] = count;
      });
      overviewRows.push(base);
    });
    const wsOverview = XLSX.utils.json_to_sheet(overviewRows);
    XLSX.utils.book_append_sheet(wb, wsOverview, "Overview");

    // 2) Date-wise
    for (const date of Object.keys(schedule)) {
      const rows = schedule[date].map((m) => ({
        Date: date,
        "Student Name": m.student_name,
        Class: m.class_name,
        Age: m.age,
        Instructor: m.instructor_name,
        "Meeting Link": m.meeting_link,
        Attendance: m.attendance,
      }));
      const ws = XLSX.utils.json_to_sheet(rows);
      XLSX.utils.book_append_sheet(wb, ws, date.replace(/\//g, "-"));
    }

    XLSX.writeFile(wb, "Meeting_Schedule.xlsx");
  };

  return (
    <button onClick={exportToExcel} style={btn}>
      Export to Excel
    </button>
  );
};

const btn = {
  background: "#16a34a",
  color: "white",
  border: "none",
  padding: "10px 14px",
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: 600,
};

export default ExportButton;
