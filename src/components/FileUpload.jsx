import React, { useState } from 'react';
import { FaUpload, FaCode, FaTrash } from 'react-icons/fa';

const FileUpload = ({ onUpload, onReset, hasData }) => {
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [pastedContent, setPastedContent] = useState('');
  const [error, setError] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const content = event.target.result;
          onUpload(content);
          setError('');
        } catch (err) {
          setError('Invalid package.json file');
        }
      };
      reader.readAsText(file);
    }
  };

  const handlePaste = () => {
    try {
      JSON.parse(pastedContent);
      onUpload(pastedContent);
      setShowPasteModal(false);
      setPastedContent('');
      setError('');
    } catch (err) {
      setError('Invalid JSON format');
    }
  };

  return (
    <>
      <div className="card">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
          Upload Package.json
        </h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-xl">
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4">
          <label className="btn-primary cursor-pointer flex items-center justify-center space-x-2">
            <FaUpload />
            <span>Upload File</span>
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          <button
            onClick={() => setShowPasteModal(true)}
            className="btn-secondary flex items-center justify-center space-x-2"
          >
            <FaCode />
            <span>Paste JSON</span>
          </button>

          {hasData && (
            <button
              onClick={onReset}
              className="px-6 py-3 bg-red-500 dark:bg-red-600 text-white font-semibold rounded-2xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <FaTrash />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {showPasteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-dark-card rounded-2xl p-6 w-full max-w-2xl">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
              Paste package.json Content
            </h3>
            
            <textarea
              value={pastedContent}
              onChange={(e) => setPastedContent(e.target.value)}
              placeholder="Paste your package.json content here..."
              className="w-full h-64 p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-teal-400"
            />
            
            {error && (
              <div className="mt-2 text-red-600 dark:text-red-400">
                {error}
              </div>
            )}
            
            <div className="flex justify-end space-x-4 mt-4">
              <button
                onClick={() => {
                  setShowPasteModal(false);
                  setPastedContent('');
                  setError('');
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handlePaste}
                className="btn-primary"
              >
                Analyze
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FileUpload;