
import React from 'react';
import { Settings } from '../types';
import { XMarkIcon } from './icons';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onSettingsChange: React.Dispatch<React.SetStateAction<Settings>>;
  onExport: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSettingsChange,
  onExport,
}) => {
  if (!isOpen) return null;

  const handleSettingChange = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    onSettingsChange(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Ρυθμίσεις</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <XMarkIcon className="w-7 h-7 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-base font-medium text-gray-700 dark:text-gray-300">Θέμα</label>
            <div className="mt-2 flex p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <button
                    onClick={() => handleSettingChange('theme', 'light')}
                    className={`w-full py-2 text-base font-medium rounded-md transition-colors capitalize ${settings.theme === 'light' ? 'bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow' : 'text-gray-600 dark:text-gray-300'}`}>
                    Φωτεινό
                </button>
                <button
                    onClick={() => handleSettingChange('theme', 'dark')}
                    className={`w-full py-2 text-base font-medium rounded-md transition-colors capitalize ${settings.theme === 'dark' ? 'bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow' : 'text-gray-600 dark:text-gray-300'}`}>
                    Σκοτεινό
                </button>
            </div>
          </div>
          <div>
            <label className="block text-base font-medium text-gray-700 dark:text-gray-300">Πρώτη Ημέρα της Εβδομάδας</label>
            <div className="mt-2 flex p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <button
                    onClick={() => handleSettingChange('firstDayOfWeek', 'sunday')}
                    className={`w-full py-2 text-base font-medium rounded-md transition-colors capitalize ${settings.firstDayOfWeek === 'sunday' ? 'bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow' : 'text-gray-600 dark:text-gray-300'}`}>
                    Κυριακή
                </button>
                <button
                    onClick={() => handleSettingChange('firstDayOfWeek', 'monday')}
                    className={`w-full py-2 text-base font-medium rounded-md transition-colors capitalize ${settings.firstDayOfWeek === 'monday' ? 'bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 shadow' : 'text-gray-600 dark:text-gray-300'}`}>
                    Δευτέρα
                </button>
            </div>
          </div>
          <div>
            <label className="block text-base font-medium text-gray-700 dark:text-gray-300">Δεδομένα</label>
            <div className="mt-2">
                <button
                    onClick={onExport}
                    className="w-full justify-center px-4 py-2 text-base font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Εξαγωγή Συμβάντων (JSON)
                </button>
                 <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                   Δημιουργήστε αντίγραφο ασφαλείας των συμβάντων σας σε ένα τοπικό αρχείο. Αυτό δεν συγχρονίζεται με καμία υπηρεσία cloud.
                 </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
