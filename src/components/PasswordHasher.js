import React, { useState } from 'react';
import { Lock, History, Trash2, Eye, EyeOff } from 'lucide-react';
import { hashPassword } from '../utils/cryptoUtils';

const PasswordHasher = () => {
  const [password, setPassword] = useState('');
  const [hash, setHash] = useState('');
  const [algorithm, setAlgorithm] = useState('SHA-256');
  const [showPassword, setShowPassword] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleHash = async () => {
    if (!password) return;
    const hashed = await hashPassword(password, algorithm);
    setHash(hashed);
    
    const historyEntry = {
      timestamp: new Date().toLocaleString(),
      algorithm: algorithm,
      hash: hashed.substring(0, 20) + '...'
    };
    setHistory([historyEntry, ...history]);
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Password Hasher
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
                  <div className="font-medium">{entry.algorithm}</div>
                  <div className="text-gray-400 font-mono text-xs">{entry.hash}</div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 pr-10"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
            >
              <option value="SHA-256">SHA-256</option>
              <option value="SHA-512">SHA-512</option>
              <option value="SHA-1">SHA-1</option>
            </select>

            <button
              onClick={handleHash}
              disabled={!password}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-2 rounded-lg font-medium"
            >
              Generate Hash
            </button>

            {hash && (
              <div className="bg-gray-800 p-4 rounded-lg">
                <h4 className="font-medium mb-2 text-green-400">Hash Result</h4>
                <div className="bg-gray-900 p-3 rounded font-mono text-xs break-all">{hash}</div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default PasswordHasher;