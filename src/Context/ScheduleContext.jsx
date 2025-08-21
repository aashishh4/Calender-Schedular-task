import React, { createContext, useContext, useState } from "react";

// Context create
const ScheduleContext = createContext();

export const ScheduleProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [selectedDates, setSelectedDates] = useState([]);
  const [schedule, setSchedule] = useState({});

  return (
    <ScheduleContext.Provider
      value={{
        students,
        setStudents,
        selectedDates,
        setSelectedDates,
        schedule,
        setSchedule,
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
};

// custom hook
export const useSchedule = () => useContext(ScheduleContext);
