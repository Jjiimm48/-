
import React from 'react';
import { PlusIcon } from './icons';

interface AddEventButtonProps {
  onClick: () => void;
}

export const AddEventButton: React.FC<AddEventButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute bottom-6 right-6 bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800 transition-transform transform hover:scale-105"
      aria-label="Προσθήκη νέου συμβάντος"
    >
      <PlusIcon className="w-8 h-8" />
    </button>
  );
};
