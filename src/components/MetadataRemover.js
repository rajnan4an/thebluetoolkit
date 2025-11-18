import React, { useState } from 'react';
import { FileKey, History, Trash2 } from 'lucide-react';

const MetadataRemover = () => {
  const [file, setFile] = useState(null);
  const [originalMeta, setOriginalMeta] = useState(null);
  const [cleanedMeta, setCleanedMeta] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      const metadata = {
        name: uploadedFile.name,
        size: `${(uploadedFile.size / 1024).toFixed(2)} KB`,
        type: uploadedFile.type,
        lastModified: new Date(uploadedFile.lastModified).toLocaleString(),
      };
      setOriginalMeta(metadata);
      setCleanedMeta(null);
    }
  };

  const removeMetadata = () => {
    if (!file) return;
    
    const cleaned = {
      name: 'sanitized_file' + file.name.substring(file.name.lastIndexOf('.')),
      size: `${(file.size / 1024).toFixed(2)} KB`,
      type: 'application/octet-stream',
      lastModified: 'Removed',
    };
    
    setCleanedMeta(cleaned);
    
    const historyEntry = {
      timestamp: new Date().toLocaleString(),
      originalFile: file.name,
      original: originalMeta,
      cleaned: cleaned
    };
    setHistory([historyEntry, ...history]);
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <FileKey className="w-5 h-5" />
          Metadata Remover
        </h3>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="flex items-center gap-2 px-3 py-1 bg-gray-700 rounded-lg hover:bg-gray-600"
        >
          <History className="w-4 h-4" />
          History
        </button>
      </div>

      {showHistory ? (
        <div className="bg-gray-800 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-medium">History</h4>
            <button onClick={clearHistory} className="text-red-400 hover:text-red-300">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {history.length === 0 ? (
              <p className="text-gray-400 text-center py-4">No history yet</p>
            ) : (
              history.map((entry, idx) => (
                <div key={idx} className="bg-gray-700 p-3 rounded text-sm">
                  <div className="text-gray-400 mb-1">{entry.timestamp}</div>
                  <div className="font-medium">{entry.originalFile}</div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <>
          <input
            type="file"
            onChange={handleFileUpload}
            className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
          />

          {originalMeta && (
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="font-medium mb-2 text-yellow-400">Original Metadata</h4>
                <div className="space-y-1 text-sm">
                  <div><span className="text-gray-400">Name:</span> {originalMeta.name}</div>
                  <div><span className="text-gray-400">Size:</span> {originalMeta.size}</div>
                  <div><span className="text-gray-400">Type:</span> {originalMeta.type}</div>
                  <div><span className="text-gray-400">Modified:</span> {originalMeta.lastModified}</div>
                </div>
              </div>

              {cleanedMeta && (
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-green-400">Cleaned Metadata</h4>
                  <div className="space-y-1 text-sm">
                    <div><span className="text-gray-400">Name:</span> {cleanedMeta.name}</div>
                    <div><span className="text-gray-400">Size:</span> {cleanedMeta.size}</div>
                    <div><span className="text-gray-400">Type:</span> {cleanedMeta.type}</div>
                    <div><span className="text-gray-400">Modified:</span> {cleanedMeta.lastModified}</div>
                  </div>
                </div>
              )}
            </div>
          )}

          <button
            onClick={removeMetadata}
            disabled={!file}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-2 rounded-lg font-medium"
          >
            Remove Metadata
          </button>
        </>
      )}
    </div>
  );
};

export default MetadataRemover;