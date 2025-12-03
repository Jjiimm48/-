
import React from 'react';
import { Event, DayOfWeek } from '../types';
import { CATEGORIES } from '../constants';

interface WeekViewProps {
  currentDate: Date;
  events: Event[];
  onEditEvent: (event: Event) => void;
  firstDayOfWeek: DayOfWeek;
}

const isSameDay = (d1: Date, d2: Date) => {
  return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
};

export const WeekView: React.FC<WeekViewProps> = ({ currentDate, events, onEditEvent, firstDayOfWeek }) => {
  const today = new Date();
  const weekDays: Date[] = [];
  
  const startOfWeek = new Date(currentDate);
  const dayOfWeek = startOfWeek.getDay();
  const diff = firstDayOfWeek === 'sunday' ? dayOfWeek : (dayOfWeek === 0 ? 6 : dayOfWeek - 1);
  startOfWeek.setDate(startOfWeek.getDate() - diff);

  for (let i = 0; i < 7; i++) {
    const day = new Date(startOfWeek);
    day.setDate(startOfWeek.getDate() + i);
    weekDays.push(day);
  }

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-7 text-center font-bold text-gray-600 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
        {weekDays.map(day => {
          const dayOfWeek = day.getDay();
          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
          return (
            <div key={day.toISOString()} className={`py-2 ${isWeekend ? 'bg-green-100 dark:bg-gray-700' : ''}`}>
              <div className="text-sm">{day.toLocaleDateString('el-GR', { weekday: 'short' })}</div>
              <div className={`text-xl font-bold ${isSameDay(day, today) ? 'text-blue-600' : 'text-gray-800 dark:text-gray-200'}`}>{day.getDate()}</div>
            </div>
          );
        })}
      </div>
      <div className="flex-1 grid grid-cols-7">
        {weekDays.map(day => {
          const dayEvents = events.filter(e => {
            const eventDate = new Date(e.date);
            const localEventDate = new Date(eventDate.valueOf() + eventDate.getTimezoneOffset() * 60 * 1000);
            return isSameDay(localEventDate, day);
          });
          
          const dayOfWeek = day.getDay();
          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

          return (
            <div key={day.toISOString()} className={`border-l border-gray-200 dark:border-gray-700 p-1 space-y-2 ${isWeekend ? 'bg-green-100 dark:bg-gray-700' : ''}`}>
              {dayEvents.map(event => {
                const category = CATEGORIES.find(c => c.id === event.category);
                const color = category ? `${category.color} ${category.darkColor}` : '';
                return (
                  <div
                    key={event.id}
                    onClick={() => onEditEvent(event)}
                    className={`p-2 rounded-lg cursor-pointer ${color}`}
                  >
                    <p className="font-semibold text-base">{event.title}</p>
                    {event.time && <p className="text-sm">{event.time}</p>}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
