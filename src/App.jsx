import React, { useState, useEffect } from 'react';
import Calendar from './Components/Calendar';
import Overview from './Components/Overview';
import { dummyStudents } from './data/dummyData';
import { scheduleMeetings } from './utils/scheduler';
import { exportToExcel } from './utils/excelExport';
import './App.css';

const App = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDates, setSelectedDates] = useState([]);
  const [students] = useState(dummyStudents);
  const [meetings, setMeetings] = useState([]);
  const [showOverview, setShowOverview] = useState(false);

  useEffect(() => {
    if (selectedDates.length > 0) {
      const scheduled = scheduleMeetings(students, selectedDates);
      setMeetings(scheduled);
    }
  }, [selectedDates, students]);

  const formatDate = (date) => {
    return date.toISOString().split('T')[0]; // YYYY-MM-DD format
  };

  const handleDateSelect = (date) => {
    const dateString = formatDate(date);
    const isSelected = selectedDates.some(d => formatDate(d) === dateString);
    
    if (isSelected) {
      setSelectedDates(selectedDates.filter(d => formatDate(d) !== dateString));
    } else {
      setSelectedDates([...selectedDates, date]);
    }
  };

  const handlePrevMonth = () => {
    const prevMonth = new Date(currentDate);
    prevMonth.setMonth(prevMonth.getMonth() - 1);
    setCurrentDate(prevMonth);
  };

  const handleNextMonth = () => {
    const nextMonth = new Date(currentDate);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    setCurrentDate(nextMonth);
  };

  const handleExport = () => {
    exportToExcel(meetings);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Class Meeting Scheduler</h1>
        <button 
          onClick={() => setShowOverview(!showOverview)}
          className="toggle-view-button"
        >
          {showOverview ? 'Show Calendar' : 'Show Overview'}
        </button>
      </header>
      
      <main className="app-main">
        {!showOverview ? (
          <>
            <div className="instructions">
              <p>Select dates on the calendar to schedule meetings. Older students will be prioritized.</p>
            </div>
            <Calendar
              currentDate={currentDate}
              onDateSelect={handleDateSelect}
              selectedDates={selectedDates}
              meetings={meetings}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
          </>
        ) : (
          <Overview meetings={meetings} onExport={handleExport} />
        )}
      </main>
    </div>
  );
};

export default App;