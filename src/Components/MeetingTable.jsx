import React from "react";

const MeetingTable = ({ meetings, date }) => {
  const rows = meetings.filter((m) => m.date === date);
  if (!rows.length) return <p>No records for {date}</p>;

  return (
    <div>
      <h3>Meetings on {date}</h3>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8 }}>
        <thead>
          <tr>
            {["Student Name", "Class", "Age", "Meeting Link", "Attendance"].map((h) => (
              <th key={h} style={{ border: "1px solid #ccc", padding: 8 }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((m, idx) => (
            <tr key={idx}>
              <td style={td}>{m.student_name}</td>
              <td style={td}>{m.class_name}</td>
              <td style={td}>{m.age}</td>
              <td style={td}>
                <a href={m.meeting_link} target="_blank" rel="noreferrer">
                  {m.meeting_link}
                </a>
              </td>
              <td style={td}>{m.attendance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const td = { border: "1px solid #ccc", padding: 8 };
export default MeetingTable;
