import * as XLSX from 'xlsx';
import { format } from 'date-fns';

export const exportToExcel = (meetings) => {
  // Group meetings by date
  const meetingsByDate = {};
  
  meetings.forEach(meeting => {
    const dateKey = format(meeting.date, 'yyyy-MM-dd');
    if (!meetingsByDate[dateKey]) {
      meetingsByDate[dateKey] = [];
    }
    meetingsByDate[dateKey].push(meeting);
  });
  
  // Create workbook
  const workbook = XLSX.utils.book_new();
  
  // Create overview sheet
  const overviewData = [['Date', 'Class', 'Meetings Count', 'Present', 'Absent', 'Late']];
  
  Object.keys(meetingsByDate).forEach(date => {
    const dateMeetings = meetingsByDate[date];
    const classDistribution = {};
    
    dateMeetings.forEach(meeting => {
      const className = meeting.student.class_name;
      classDistribution[className] = (classDistribution[className] || 0) + 1;
    });
    
    Object.keys(classDistribution).forEach(className => {
      const classMeetings = dateMeetings.filter(m => m.student.class_name === className);
      const attendanceSummary = classMeetings.reduce((acc, meeting) => {
        if (meeting.attendance === 'present') acc.present++;
        if (meeting.attendance === 'absent') acc.absent++;
        if (meeting.attendance === 'late') acc.late++;
        return acc;
      }, { present: 0, absent: 0, late: 0 });
      
      overviewData.push([
        date,
        className,
        classDistribution[className],
        attendanceSummary.present,
        attendanceSummary.absent,
        attendanceSummary.late
      ]);
    });
  });
  
  const overviewSheet = XLSX.utils.aoa_to_sheet(overviewData);
  XLSX.utils.book_append_sheet(workbook, overviewSheet, 'Overview');
  
  // Create date-wise sheets
  Object.keys(meetingsByDate).forEach(date => {
    const dateMeetings = meetingsByDate[date];
    const dateData = [
      ['Student Name', 'Class Name', 'Age', 'Meeting Link', 'Attendance Status']
    ];
    
    dateMeetings.forEach(meeting => {
      dateData.push([
        meeting.student.student_name,
        meeting.student.class_name,
        meeting.student.age,
        meeting.meetingLink,
        meeting.attendance || 'Not marked'
      ]);
    });
    
    const dateSheet = XLSX.utils.aoa_to_sheet(dateData);
    XLSX.utils.book_append_sheet(workbook, dateSheet, `Meetings ${date}`);
  });
  
  // Generate Excel file and trigger download
  XLSX.writeFile(workbook, 'Meeting_Schedule.xlsx');
};