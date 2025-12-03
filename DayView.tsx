
import React from 'react';
import { Event } from '../types';
import { CATEGORIES } from '../constants';

interface DayViewProps {
  currentDate: Date;
  events: Event[];
  onEditEvent: (event: Event) => void;
}

const isSameDay = (d1: Date, d2: Date) => {
  return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
};

export const DayView: React.FC<DayViewProps> = ({ currentDate, events, onEditEvent }) => {
  const dayEvents = events.filter(e => {
      const eventDate = new Date(e.date);
      const localEventDate = new Date(eventDate.valueOf() + eventDate.getTimezoneOffset() * 60 * 1000);
      return isSameDay(localEventDate, currentDate);
  });

  const allDayEvents = dayEvents.filter(e => !e.time);
  const timedEvents = dayEvents.filter(e => e.time);

  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="flex flex-col h-full">
      <div className="border-b border-gray-200 dark:border-gray-700 pb-2 mb-2">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Ολοήμερα</h3>
        <div className="mt-2 space-y-2">
          {allDayEvents.length > 0 ? (
            allDayEvents.map(event => {
              const category = CATEGORIES.find(c => c.id === event.category);
              const color = category ? `${category.color} ${category.darkColor}` : '';
              return (
                <div key={event.id} onClick={() => onEditEvent(event)} className={`p-2 rounded-lg cursor-pointer ${color}`}>
                  <p className="font-semibold text-base">{event.title}</p>
                </div>
              );
            })
          ) : (
            <p className="text-base text-gray-500 dark:text-gray-400">Χωρίς ολοήμερα συμβάντα.</p>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="relative">
          {hours.map(hour => (
            <div key={hour} className="flex h-20 border-b border-gray-200 dark:border-gray-700">
              <div className="w-16 text-right pr-2 pt-1 text-sm text-gray-500 dark:text-gray-400">
                {hour.toString().padStart(2, '0')}:00
              </div>
              <div className="flex-1"></div>
            </div>
          ))}
          {timedEvents.map(event => {
            if (!event.time) return null;
            const [hour, minute] = event.time.split(':').map(Number);
            // Each hour is 5rem (h-20 = 80px).
            const top = (hour + minute / 60) * 5; 
            const category = CATEGORIES.find(c => c.id === event.category);
            const color = category ? `${category.color} ${category.darkColor}` : '';
            return (
              <div
                key={event.id}
                onClick={() => onEditEvent(event)}
                className={`absolute left-16 right-0 p-2 rounded-lg cursor-pointer ml-2 mr-2 ${color}`}
                style={{ top: `${top}rem` }}
              >
                <p className="font-semibold text-base">{event.title}</p>
                <p className="text-sm">{event.time}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
