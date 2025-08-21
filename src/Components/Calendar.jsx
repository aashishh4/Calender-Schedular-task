import React from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, 
  isSameMonth, isToday, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Calendar = ({
  currentDate,
  onDateSelect,
  selectedDates,
  meetings,
  onPrevMonth,
  onNextMonth
}) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const calendarDays = days.map(day => ({
    date: day,
    isCurrentMonth: isSameMonth(day, currentDate),
    isToday: isToday(day),
    meetings: meetings.filter(meeting => 
      format(meeting.date, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd')
    )
  }));

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button onClick={onPrevMonth} className="nav-button">
          <ChevronLeft size={20} />
        </button>
        <h2>{format(currentDate, 'MMMM yyyy')}</h2>
        <button onClick={onNextMonth} className="nav-button">
          <ChevronRight size={20} />
        </button>
      </div>
      
      <div className="weekdays">
        {weekdays.map(day => (
          <div key={day} className="weekday">{day}</div>
        ))}
      </div>
      
      <div className="days-grid">
        {calendarDays.map(day => {
          const isSelected = selectedDates.some(selectedDate => 
            format(selectedDate, 'yyyy-MM-dd') === format(day.date, 'yyyy-MM-dd')
          );
          
          return (
            <div
              key={day.date.toString()}
              className={`day ${day.isCurrentMonth ? 'current-month' : 'other-month'} ${
                day.isToday ? 'today' : ''
              } ${isSelected ? 'selected' : ''}`}
              onClick={() => onDateSelect(day.date)}
            >
              <div className="day-number">{format(day.date, 'd')}</div>
              {day.meetings.length > 0 && (
                <div className="meeting-indicator">
                  {day.meetings.length} meeting(s)
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;