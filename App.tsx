
import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { MonthView } from './components/MonthView';
import { WeekView } from './components/WeekView';
import { DayView } from './components/DayView';
import { EventModal } from './components/EventModal';
import { SettingsModal } from './components/SettingsModal';
import { AddEventButton } from './components/AddEventButton';
import { useCalendar } from './hooks/useCalendar';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useHolidays } from './hooks/useHolidays';
import { useSwipe } from './hooks/useSwipe';
import { Event, Settings, View } from './types';
import { CATEGORIES } from './constants';

const App: React.FC = () => {
  const [settings, setSettings] = useLocalStorage<Settings>('calendarSettings', {
    theme: 'light',
    firstDayOfWeek: 'monday',
  });

  const [events, setEvents] = useLocalStorage<Event[]>('calendarEvents', []);
  const [view, setView] = useState<View>('month');
  const {
    currentDate,
    setCurrentDate,
    daysInMonth,
    startDayOfMonth,
  } = useCalendar(settings.firstDayOfWeek);

  // Get holidays for the current, previous, and next year to ensure smooth navigation
  const currentYear = currentDate.getFullYear();
  const currentYearHolidays = useHolidays(currentYear);
  const nextYearHolidays = useHolidays(currentYear + 1);
  const prevYearHolidays = useHolidays(currentYear - 1);

  const allHolidays = useMemo(() => {
      return [...prevYearHolidays, ...currentYearHolidays, ...nextYearHolidays];
  }, [prevYearHolidays, currentYearHolidays, nextYearHolidays]);
  
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  useEffect(() => {
    const root = window.document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  // Navigation Logic
  const handlePrev = () => {
    const newDate = new Date(currentDate);
    if (view === 'month') {
      newDate.setMonth(currentDate.getMonth() - 1);
    } else if (view === 'week') {
      newDate.setDate(currentDate.getDate() - 7);
    } else {
      newDate.setDate(currentDate.getDate() - 1);
    }
    setCurrentDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(currentDate);
    if (view === 'month') {
      newDate.setMonth(currentDate.getMonth() + 1);
    } else if (view === 'week') {
      newDate.setDate(currentDate.getDate() + 7);
    } else {
      newDate.setDate(currentDate.getDate() + 1);
    }
    setCurrentDate(newDate);
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  // Swipe Handlers
  // Swiping Left means moving forward in time (Next)
  // Swiping Right means moving backward in time (Prev)
  const swipeHandlers = useSwipe({
    onSwipedLeft: handleNext,
    onSwipedRight: handlePrev,
  });
  
  const handleAddEventClick = (date: Date) => {
    setSelectedDate(date);
    setSelectedEvent(null);
    setIsEventModalOpen(true);
  };

  const handleEditEventClick = (event: Event) => {
    setSelectedEvent(event);
    setSelectedDate(new Date(event.date));
    setIsEventModalOpen(true);
  };

  const handleSaveEvent = (eventData: Omit<Event, 'id'>) => {
    if (selectedEvent) {
      // If it's a read-only event (like a holiday), do nothing
      if (selectedEvent.isReadOnly) return;
      setEvents(events.map(e => e.id === selectedEvent.id ? { ...eventData, id: selectedEvent.id } : e));
    } else {
      setEvents([...events, { ...eventData, id: Date.now().toString() }]);
    }
    setIsEventModalOpen(false);
    setSelectedEvent(null);
  };

  const handleDeleteEvent = (eventId: string) => {
    // Determine if the event is read-only before deleting (though UI should prevent this)
    const eventToDelete = events.find(e => e.id === eventId);
    if (eventToDelete?.isReadOnly) return;
    
    setEvents(events.filter(e => e.id !== eventId));
    setIsEventModalOpen(false);
    setSelectedEvent(null);
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(events));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "aplo_imerologio_backup.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const sortedEvents = useMemo(() => {
    // Merge user events with holidays
    const combinedEvents = [...events, ...allHolidays];
    return combinedEvents.sort((a, b) => {
      // All day events (no time) come first
      if (!a.time && b.time) return -1;
      if (a.time && !b.time) return 1;
      if (!a.time && !b.time) return 0;
      
      const timeA = a.time ? a.time.split(':').map(Number) : [0, 0];
      const timeB = b.time ? b.time.split(':').map(Number) : [0, 0];
      return timeA[0] - timeB[0] || timeA[1] - timeB[1];
    });
  }, [events, allHolidays]);

  const renderView = () => {
    switch (view) {
      case 'month':
        return (
          <MonthView
            currentDate={currentDate}
            daysInMonth={daysInMonth}
            startDayOfMonth={startDayOfMonth}
            events={sortedEvents}
            onAddEvent={handleAddEventClick}
            onEditEvent={handleEditEventClick}
            firstDayOfWeek={settings.firstDayOfWeek}
          />
        );
      case 'week':
        return <WeekView currentDate={currentDate} events={sortedEvents} onEditEvent={handleEditEventClick} firstDayOfWeek={settings.firstDayOfWeek} />;
      case 'day':
        return <DayView currentDate={currentDate} events={sortedEvents} onEditEvent={handleEditEventClick} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-green-50 dark:bg-gray-800 shadow-lg font-sans">
      <Header
        currentDate={currentDate}
        view={view}
        setView={setView}
        onPrev={handlePrev}
        onNext={handleNext}
        onToday={handleToday}
        onSettingsClick={() => setIsSettingsModalOpen(true)}
      />
      <main 
        className="flex-1 overflow-y-auto p-2 sm:p-4 touch-pan-y" 
        {...swipeHandlers}
      >
        {renderView()}
      </main>
      
      <AddEventButton onClick={() => handleAddEventClick(new Date())} />
      
      <EventModal
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        event={selectedEvent}
        selectedDate={selectedDate}
        categories={CATEGORIES}
      />
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        settings={settings}
        onSettingsChange={setSettings}
        onExport={handleExport}
      />
    </div>
  );
};

export default App;
