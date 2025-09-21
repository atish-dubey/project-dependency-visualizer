import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import DependencyGraph from './components/DependencyGraph';
import DependencyTable from './components/DependencyTable';
import SearchBar from './components/SearchBar';
import AboutSection from './components/AboutSection';
import { parsePackageJson, formatGraphData } from './utils/packageParser';
import { checkOutdatedDependencies } from './utils/npmRegistry';
import { useTheme } from './contexts/ThemeContext';

function App() {
  const { isDark } = useTheme();
  const [projectData, setProjectData] = useState(null);
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [versionInfo, setVersionInfo] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);
  const [error, setError] = useState(null);

  const handleFileUpload = async (content) => {
    try {
      setLoading(true);
      setError(null);
      const parsed = parsePackageJson(content);
      setProjectData(parsed);
      
      // Check for outdated dependencies
      const versions = await checkOutdatedDependencies(parsed.dependencies);
      setVersionInfo(versions);
      
      // Format data for graph
      const graph = formatGraphData(parsed, versions);
      setGraphData(graph);
    } catch (error) {
      console.error('Error processing package.json:', error);
      setError('Error processing package.json. Please check the format.');
      setProjectData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setProjectData(null);
    setGraphData({ nodes: [], links: [] });
    setVersionInfo({});
    setSearchTerm('');
    setSelectedNode(null);
    setError(null);
  };

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${
      isDark 
        ? 'from-gray-900 via-dark-bg to-gray-900' 
        : 'from-blue-50 via-light-bg to-teal-50'
    } transition-colors duration-300`}>
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <FileUpload 
            onUpload={handleFileUpload} 
            onReset={handleReset}
            hasData={!!projectData}
          />

          {error && (
            <div className="card bg-red-50 dark:bg-red-900/20">
              <p className="text-red-700 dark:text-red-400">
                {error}
              </p>
            </div>
          )}

          {loading && (
            <div className="card text-center">
              <div className="inline-flex items-center space-x-2">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                <span className="text-gray-600 dark:text-gray-400">
                  Analyzing dependencies...
                </span>
              </div>
            </div>
          )}

          {projectData && !loading && (
            <>
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <DependencyGraph 
                  graphData={graphData} 
                  onNodeClick={handleNodeClick}
                />
                
                <div className="space-y-6">
                  {selectedNode && (
                    <div className="card bg-gradient-to-r from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-700">
                      <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-2">
                        Selected Package Details
                      </h3>
                      <div className="space-y-2 text-sm">
                        <p>
                          <span className="font-semibold">Name:</span> {selectedNode.name}
                        </p>
                        <p>
                          <span className="font-semibold">Current Version:</span> {selectedNode.version}
                        </p>
                        <p>
                          <span className="font-semibold">Latest Version:</span> {selectedNode.latestVersion}
                        </p>
                        <p>
                          <span className="font-semibold">Status:</span>{' '}
                          <span className={selectedNode.isOutdated ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}>
                            {selectedNode.isOutdated ? 'Update Available' : 'Up to Date'}
                          </span>
                        </p>
                      </div>
                    </div>
                  )}
                  
                  <div className="card">
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-4">
                      Summary
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {projectData.dependencies?.length || 0}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          Total Dependencies
                        </div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                          {Object.values(versionInfo).filter(v => v.isOutdated).length}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          Outdated Packages
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <DependencyTable 
                dependencies={projectData.dependencies || []}
                versionInfo={versionInfo}
                searchTerm={searchTerm}
              />
            </>
          )}
        </div>
      </main>

      <AboutSection />
    </div>
  );
}

export default App;