import React, { useState } from 'react';
import { Shield, FileKey, Lock, Key } from 'lucide-react';
import MetadataRemover from './components/MetadataRemover';
import PasswordHasher from './components/PasswordHasher';
import AsymmetricEncryption from './components/AsymmetricEncryption';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('metadata');

  const tabs = [
    { id: 'metadata', name: 'Metadata Remover', icon: FileKey },
    { id: 'hasher', name: 'Password Hasher', icon: Lock },
    { id: 'encryption', name: 'Encryption', icon: Key },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Shield className="w-10 h-10 text-blue-400" />
            <h1 className="text-4xl font-bold">The Blue Tool Kit</h1>
          </div>
          <p className="text-gray-400">Secure tools for metadata removal, hashing, and encryption</p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur rounded-xl shadow-2xl p-6">
          <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-700 pb-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.name}
                </button>
              );
            })}
          </div>

          <div className="min-h-[400px]">
            {activeTab === 'metadata' && <MetadataRemover />}
            {activeTab === 'hasher' && <PasswordHasher />}
            {activeTab === 'encryption' && <AsymmetricEncryption />}
          </div>
        </div>

        <div className="text-center mt-6 text-gray-400 text-sm">
          <p>Go Blue Team.</p>
        </div>
      </div>
    </div>
  );
}

export default App;