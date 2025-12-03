
import { useState, useMemo } from 'react';
import { DayOfWeek } from '../types';

export const useCalendar = (firstDayOfWeek: DayOfWeek = 'sunday') => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    return new Date(year, month + 1, 0).getDate();
  }, [currentDate]);

  const startDayOfMonth = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    if (firstDayOfWeek === 'monday') {
      return (firstDay === 0) ? 6 : firstDay - 1;
    }
    return firstDay; // Sunday is 0
  }, [currentDate, firstDayOfWeek]);

  return { currentDate, setCurrentDate, daysInMonth, startDayOfMonth };
};
