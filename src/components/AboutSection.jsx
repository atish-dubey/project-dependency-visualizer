import React, { useState } from 'react';
import { FaInfoCircle, FaTimes } from 'react-icons/fa';

const AboutSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-500 dark:bg-teal-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200"
      >
        <FaInfoCircle className="text-xl" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-dark-card rounded-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                How to Use Dependency Visualizer
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>

            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <section>
                <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-2">
                  Getting Started
                </h3>
                <p>
                  This tool helps you visualize and analyze the dependencies in your JavaScript/Node.js projects.
                  Simply upload or paste your package.json file to get started.
                </p>
              </section>

              <section>
                <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-2">
                  Step-by-Step Guide
                </h3>
                <ol className="list-decimal list-inside space-y-2">
                  <li>
                    <strong>Upload your package.json:</strong> Click the "Upload File" button or "Paste JSON" to input your package.json content.
                  </li>
                  <li>
                    <strong>View the Graph:</strong> See all your dependencies visualized as an interactive network graph.
                  </li>
                  <li>
                    <strong>Check for Updates:</strong> Red nodes indicate outdated packages that have newer versions available.
                  </li>
                  <li>
                    <strong>Explore Details:</strong> Click on any node to see version details and update information.
                  </li>
                  <li>
                    <strong>Search & Sort:</strong> Use the search bar and table view to find specific dependencies quickly.
                  </li>
                </ol>
              </section>

              <section>
                <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-2">
                  Understanding the Visualization
                </h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <strong>Blue Node:</strong> Your main project (root)
                  </li>
                  <li>
                    <strong>Green Nodes:</strong> Dependencies that are up-to-date
                  </li>
                  <li>
                    <strong>Red Nodes:</strong> Dependencies with available updates
                  </li>
                  <li>
                    <strong>Lines:</strong> Show the relationship between your project and its dependencies
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-2">
                  Pro Tips
                </h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Toggle between light and dark themes using the switch in the header</li>
                  <li>Use the table view for a detailed list of all dependencies</li>
                  <li>Sort columns in the table by clicking on the headers</li>
                  <li>The search function works across both the graph and table views</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AboutSection;