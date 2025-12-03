
import React, { useState, useEffect } from 'react';
import { Event, Category } from '../types';
import { XMarkIcon, TrashIcon } from './icons';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: Omit<Event, 'id'>) => void;
  onDelete: (eventId: string) => void;
  event: Event | null;
  selectedDate: Date;
  categories: Category[];
}

export const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  event,
  selectedDate,
  categories,
}) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [category, setCategory] = useState<string>(categories[0].id);

  const isReadOnly = event?.isReadOnly || false;

  useEffect(() => {
    if (event) {
      setTitle(event.title);
      setDate(event.date);
      setTime(event.time || '');
      setCategory(event.category);
    } else {
      setTitle('');
      setDate(selectedDate.toISOString().split('T')[0]);
      setTime('');
      setCategory(categories[0].id);
    }
  }, [event, selectedDate, isOpen, categories]);
  
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly) return;
    if (!title) return;
    onSave({ title, date, time, category: category as any });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isReadOnly ? 'Λεπτομέρειες Αργίας' : (event ? 'Επεξεργασία Συμβάντος' : 'Προσθήκη Συμβάντος')}
          </h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <XMarkIcon className="w-7 h-7 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
        <form onSubmit={handleSave}>
          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="title" className="block text-base font-medium text-gray-700 dark:text-gray-300">Τίτλος</label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isReadOnly}
                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base text-gray-900 dark:text-white disabled:opacity-70 disabled:cursor-not-allowed"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="block text-base font-medium text-gray-700 dark:text-gray-300">Ημερομηνία</label>
                <input
                  type="date"
                  id="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  disabled={isReadOnly}
                  className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base text-gray-900 dark:text-white disabled:opacity-70 disabled:cursor-not-allowed"
                  required
                />
              </div>
              <div>
                <label htmlFor="time" className="block text-base font-medium text-gray-700 dark:text-gray-300">Ώρα (προαιρετικό)</label>
                <input
                  type="time"
                  id="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  disabled={isReadOnly}
                  className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base text-gray-900 dark:text-white disabled:opacity-70 disabled:cursor-not-allowed"
                />
              </div>
            </div>
            <div>
              <label htmlFor="category" className="block text-base font-medium text-gray-700 dark:text-gray-300">Κατηγορία</label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                disabled={isReadOnly}
                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base text-gray-900 dark:text-white disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 rounded-b-lg">
            {event && !isReadOnly && (
              <button
                type="button"
                onClick={() => onDelete(event.id)}
                className="p-2 text-red-600 dark:text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full"
              >
                <TrashIcon className="w-6 h-6" />
              </button>
            )}
            <div className="flex-grow"></div>
            {isReadOnly ? (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-base font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Κλείσιμο
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-base font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Ακύρωση
                </button>
                <button
                  type="submit"
                  className="ml-3 inline-flex justify-center px-4 py-2 text-base font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Αποθήκευση
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
