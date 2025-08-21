import React from 'react';
import { format } from 'date-fns';
import { getClassDistribution, getAttendanceSummary } from '../utils/scheduler';

const Overview = ({ meetings, onExport }) => {
  const classDistribution = getClassDistribution(meetings);
  const attendanceSummary = getAttendanceSummary(meetings);
  
  // Group meetings by date
  const meetingsByDate = {};
  
  meetings.forEach(meeting => {
    const dateKey = format(meeting.date, 'yyyy-MM-dd');
    if (!meetingsByDate[dateKey]) {
      meetingsByDate[dateKey] = [];
    }
    meetingsByDate[dateKey].push(meeting);
  });

  return (
    <div className="overview">
      <div className="overview-header">
        <h2>Meeting Overview</h2>
        <button onClick={onExport} className="export-button">
          Export to Excel
        </button>
      </div>
      
      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Meetings</h3>
          <p>{meetings.length}</p>
        </div>
        
        <div className="summary-card">
          <h3>Present</h3>
          <p>{attendanceSummary.present}</p>
        </div>
        
        <div className="summary-card">
          <h3>Absent</h3>
          <p>{attendanceSummary.absent}</p>
        </div>
        
        <div className="summary-card">
          <h3>Late</h3>
          <p>{attendanceSummary.late}</p>
        </div>
      </div>
      
      <div className="class-distribution">
        <h3>Class Distribution</h3>
        <div className="distribution-list">
          {Object.entries(classDistribution).map(([className, count]) => (
            <div key={className} className="distribution-item">
              <span>{className}</span>
              <span>{count} meetings</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="date-wise-meetings">
        <h3>Meetings by Date</h3>
        {Object.entries(meetingsByDate).map(([date, dateMeetings]) => (
          <div key={date} className="date-section">
            <h4>{date}</h4>
            <div className="meetings-list">
              {dateMeetings.map(meeting => (
                <div key={meeting.id} className="meeting-item">
                  <div className="student-info">
                    <strong>{meeting.student.student_name}</strong>
                    <span>{meeting.student.class_name} (Age: {meeting.student.age})</span>
                  </div>
                  <div className={`attendance-status ${meeting.attendance || 'pending'}`}>
                    {meeting.attendance || 'Attendance pending'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Overview;