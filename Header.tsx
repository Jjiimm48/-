
import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon, Cog6ToothIcon } from './icons';
import { View } from '../types';

interface HeaderProps {
  currentDate: Date;
  view: View;
  setView: (view: View) => void;
  onSettingsClick: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentDate,
  view,
  setView,
  onSettingsClick,
  onPrev,
  onNext,
  onToday,
}) => {
  
  const getHeaderText = () => {
    if (view === 'day') {
      return currentDate.toLocaleDateString('el-GR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    }
    const month = currentDate.toLocaleString('el-GR', { month: 'long' });
    return `${month.charAt(0).toUpperCase() + month.slice(1)} ${currentDate.getFullYear()}`;
  };

  const viewOptions: View[] = ['month', 'week', 'day'];
  const viewNames: Record<View, string> = {
    month: 'Μήνας',
    week: 'Εβδομάδα',
    day: 'Ημέρα'
  };

  return (
    <header className="p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm text-gray-800 dark:text-gray-200 select-none">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mr-4">Απλό Ημερολόγιο</h1>
            <button onClick={onToday} className="text-base font-bold text-blue-600 dark:text-blue-400 hover:underline">
                Σήμερα
            </button>
        </div>
        <div className="flex items-center space-x-2">
            <button onClick={onPrev} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <ChevronLeftIcon />
            </button>
            <button onClick={onNext} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <ChevronRightIcon />
            </button>
            <button onClick={onSettingsClick} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <Cog6ToothIcon />
            </button>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold w-full text-center">{getHeaderText()}</h2>
      </div>
       <div className="mt-4">
          <div className="flex p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
            {viewOptions.map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`w-full py-2 text-base font-medium rounded-md transition-colors capitalize ${
                  view === v
                    ? 'bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {viewNames[v]}
              </button>
            ))}
          </div>
        </div>
    </header>
  );
};
