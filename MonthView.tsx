
import React from 'react';
import { Event, DayOfWeek } from '../types';
import { CATEGORIES } from '../constants';

interface MonthViewProps {
  currentDate: Date;
  daysInMonth: number;
  startDayOfMonth: number;
  events: Event[];
  onAddEvent: (date: Date) => void;
  onEditEvent: (event: Event) => void;
  firstDayOfWeek: DayOfWeek;
}

const isSameDay = (d1: Date, d2: Date) => {
  return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
};

export const MonthView: React.FC<MonthViewProps> = ({
  currentDate,
  daysInMonth,
  startDayOfMonth,
  events,
  onAddEvent,
  onEditEvent,
  firstDayOfWeek,
}) => {
  const today = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const weekDays =
    firstDayOfWeek === 'sunday'
      ? ['Κυρ', 'Δευ', 'Τρι', 'Τετ', 'Πεμ', 'Παρ', 'Σαβ']
      : ['Δευ', 'Τρι', 'Τετ', 'Πεμ', 'Παρ', 'Σαβ', 'Κυρ'];

  const blanks = Array(startDayOfMonth).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-7 gap-1 text-center text-base">
      {weekDays.map((day) => (
        <div key={day} className="font-bold text-gray-600 dark:text-gray-400 py-2">
          {day}
        </div>
      ))}
      {blanks.map((_, i) => (
        <div key={`blank-${i}`} />
      ))}
      {days.map((day) => {
        const date = new Date(year, month, day);
        const isToday = isSameDay(date, today);
        const dayOfWeek = date.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

        const dayEvents = events.filter(e => {
            const eventDate = new Date(e.date);
            // Adjust for timezone offset
            const localEventDate = new Date(eventDate.valueOf() + eventDate.getTimezoneOffset() * 60 * 1000);
            return isSameDay(localEventDate, date);
        });

        return (
          <div
            key={day}
            className={`relative py-1 flex flex-col items-center cursor-pointer min-h-[90px] ${
              isWeekend ? 'bg-green-100 dark:bg-gray-700 rounded' : ''
            }`}
            onClick={() => onAddEvent(date)}
          >
            <span
              className={`w-8 h-8 flex items-center justify-center rounded-full text-base font-bold mb-1 ${
                isToday
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-800 dark:text-gray-200'
              }`}
            >
              {day}
            </span>
            <div className="w-full space-y-1">
              {dayEvents.slice(0, 2).map((event) => {
                const category = CATEGORIES.find(c => c.id === event.category);
                const color = category ? `${category.color} ${category.darkColor}` : '';
                return (
                  <div 
                    key={event.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditEvent(event);
                    }}
                    className={`w-full px-1 py-0.5 rounded text-sm truncate ${color}`}
                  >
                    {event.title}
                  </div>
                );
              })}
              {dayEvents.length > 2 && (
                <div className="text-sm text-gray-500 dark:text-gray-400">+{dayEvents.length - 2} ακόμα</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
