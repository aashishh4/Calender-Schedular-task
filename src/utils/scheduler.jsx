import { addDays, format } from 'date-fns';

export const scheduleMeetings = (students, selectedDates) => {
  // Sort students by age (descending) for priority
  const sortedStudents = [...students].sort((a, b) => b.age - a.age);
  
  const scheduledMeetings = [];
  let dateIndex = 0;
  
  // Distribute meetings across selected dates
  sortedStudents.forEach((student, studentIndex) => {
    for (let i = 0; i < student.meetings; i++) {
      const meetingDate = selectedDates[dateIndex % selectedDates.length];
      
      scheduledMeetings.push({
        id: `${student.student_name}-${i}-${studentIndex}`,
        date: meetingDate,
        student,
        status: 'scheduled',
        meetingLink: `https://meet.example.com/${format(meetingDate, 'yyyy-MM-dd')}-${student.student_name}`
      });
      
      dateIndex++;
    }
  });
  
  return scheduledMeetings;
};

export const getClassDistribution = (meetings) => {
  const distribution = {};
  
  meetings.forEach(meeting => {
    const className = meeting.student.class_name;
    distribution[className] = (distribution[className] || 0) + 1;
  });
  
  return distribution;
};

export const getAttendanceSummary = (meetings) => {
  let present = 0;
  let absent = 0;
  let late = 0;
  
  meetings.forEach(meeting => {
    if (meeting.attendance === 'present') present++;
    if (meeting.attendance === 'absent') absent++;
    if (meeting.attendance === 'late') late++;
  });
  
  return { present, absent, late };
};