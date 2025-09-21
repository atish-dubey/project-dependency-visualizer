import React, { useState, useMemo } from 'react';
import { FaSort, FaSortUp, FaSortDown, FaExclamationTriangle } from 'react-icons/fa';

const DependencyTable = ({ dependencies = [], versionInfo = {}, searchTerm = '' }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedDeps = useMemo(() => {
    // Added safety check for dependencies
    if (!Array.isArray(dependencies)) {
      console.error('Dependencies prop must be an array');
      return [];
    }
    
    let filtered = dependencies.filter(dep =>
      dep.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];
        
        if (sortConfig.key === 'latestVersion' || sortConfig.key === 'currentVersion') {
          aValue = versionInfo[a.name]?.[sortConfig.key === 'latestVersion' ? 'latest' : 'current'] || a.version;
          bValue = versionInfo[b.name]?.[sortConfig.key === 'latestVersion' ? 'latest' : 'current'] || b.version;
        }
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [dependencies, searchTerm, sortConfig, versionInfo]);

  const SortIcon = ({ column }) => {
    if (sortConfig.key === column) {
      return sortConfig.direction === 'asc' ? <FaSortUp /> : <FaSortDown />;
    }
    return <FaSort className="opacity-50" />;
  };

  return (
    <div className="card overflow-hidden">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        Dependencies Table
      </h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th
                onClick={() => handleSort('name')}
                className="text-left p-3 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <span>Package Name</span>
                  <SortIcon column="name" />
                </div>
              </th>
              <th
                onClick={() => handleSort('type')}
                className="text-left p-3 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <span>Type</span>
                  <SortIcon column="type" />
                </div>
              </th>
              <th
                onClick={() => handleSort('currentVersion')}
                className="text-left p-3 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <span>Current Version</span>
                  <SortIcon column="currentVersion" />
                </div>
              </th>
              <th
                onClick={() => handleSort('latestVersion')}
                className="text-left p-3 font-semibold text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <span>Latest Version</span>
                  <SortIcon column="latestVersion" />
                </div>
              </th>
              <th className="text-left p-3 font-semibold text-gray-700 dark:text-gray-300">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedDeps.map((dep, index) => {
              const info = versionInfo[dep.name];
              const isOutdated = info?.isOutdated;
              
              return (
                <tr
                  key={dep.name}
                  className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <td className="p-3 font-medium text-gray-800 dark:text-white">
                    {dep.name}
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                      dep.type === 'dependency' 
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                        : 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400'
                    }`}>
                      {dep.type === 'dependency' ? 'Dependency' : 'Dev Dependency'}
                    </span>
                  </td>
                  <td className="p-3 text-gray-600 dark:text-gray-400">
                    {dep.rawVersion}
                  </td>
                  <td className="p-3 text-gray-600 dark:text-gray-400">
                    {info?.latest || dep.version}
                  </td>
                  <td className="p-3">
                    {isOutdated ? (
                      <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400">
                        <FaExclamationTriangle />
                        <span className="text-sm font-medium">Update Available</span>
                      </div>
                    ) : (
                      <span className="text-green-600 dark:text-green-400 text-sm font-medium">
                        Up to date
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        
        {filteredAndSortedDeps.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No dependencies found
          </div>
        )}
      </div>
    </div>
  );
};

export default DependencyTable;