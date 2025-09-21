import React from 'react';
import { FaGithub, FaChartLine } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  return (
    <header className="bg-white dark:bg-dark-card shadow-lg transition-colors duration-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FaChartLine className="text-3xl text-blue-500 dark:text-teal-400" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                Dependency Visualizer
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Analyze and visualize your project dependencies
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/atish-dubey/project-dependency-visualizer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors"
            >
              <FaGithub className="text-2xl" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;