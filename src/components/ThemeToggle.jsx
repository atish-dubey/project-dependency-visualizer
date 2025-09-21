import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 bg-gray-300 dark:bg-gray-600 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-teal-400"
    >
      <div
        className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 flex items-center justify-center ${
          isDark ? 'translate-x-7' : ''
        }`}
      >
        {isDark ? (
          <FaMoon className="text-xs text-gray-700" />
        ) : (
          <FaSun className="text-xs text-yellow-500" />
        )}
      </div>
    </button>
  );
};

export default ThemeToggle;