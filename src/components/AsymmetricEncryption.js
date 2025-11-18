import React, { useState } from 'react';
import { Key, History, Trash2 } from 'lucide-react';
import { generateKeyPair, exportKey, encryptData, decryptData } from '../utils/cryptoUtils';

const AsymmetricEncryption = () => {
  const [plainText, setPlainText] = useState('');
  const [cipherText, setCipherText] = useState('');
  const [publicKey, setPublicKey] = useState('');
  const [privateKey, setPrivateKey] = useState('');
  const [keyPair, setKeyPair] = useState(null);
  const [mode, setMode] = useState('encrypt');
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const generateKeys = async () => {
    const keys = await generateKeyPair();
    setKeyPair(keys);
    const pubKey = await exportKey(keys.publicKey, 'public');
    const privKey = await exportKey(keys.privateKey, 'private');
    setPublicKey(pubKey);
    setPrivateKey(privKey);
  };

  const encryptText = async () => {
    if (!plainText || !keyPair) return;
    
    try {
      const encrypted = await encryptData(plainText, keyPair.publicKey);
      setCipherText(encrypted);
      
      const historyEntry = {
        timestamp: new Date().toLocaleString(),
        action: 'Encrypt',
        preview: plainText.substring(0, 30) + (plainText.length > 30 ? '...' : '')
      };
      setHistory([historyEntry, ...history]);
    } catch (error) {
      alert('Encryption failed: ' + error.message);
    }
  };

  const decryptText = async () => {
    if (!cipherText || !keyPair) return;
    
    try {
      const decrypted = await decryptData(cipherText, keyPair.privateKey);
      setPlainText(decrypted);
      
      const historyEntry = {
        timestamp: new Date().toLocaleString(),
        action: 'Decrypt',
        preview: 'Decryption successful'
      };
      setHistory([historyEntry, ...history]);
    } catch (error) {
      alert('Decryption failed: ' + error.message);
    }
  };

  const clearHistory = () => setHistory([]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Key className="w-5 h-5" />
          Asymmetric Encryption (RSA)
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
                  <div className="font-medium">{entry.action}</div>
                  <div className="text-gray-400">{entry.preview}</div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <>
          <button
            onClick={generateKeys}
            className="w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg font-medium"
          >
            Generate Key Pair
          </button>

          {publicKey && (
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-800 p-3 rounded-lg">
                <h4 className="font-medium mb-2 text-green-400 text-sm">Public Key</h4>
                <textarea
                  value={publicKey}
                  readOnly
                  className="w-full bg-gray-900 p-2 rounded font-mono text-xs h-24 resize-none"
                />
              </div>
              <div className="bg-gray-800 p-3 rounded-lg">
                <h4 className="font-medium mb-2 text-red-400 text-sm">Private Key</h4>
                <textarea
                  value={privateKey}
                  readOnly
                  className="w-full bg-gray-900 p-2 rounded font-mono text-xs h-24 resize-none"
                />
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => setMode('encrypt')}
              className={`flex-1 py-2 rounded-lg font-medium ${
                mode === 'encrypt' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              Encrypt
            </button>
            <button
              onClick={() => setMode('decrypt')}
              className={`flex-1 py-2 rounded-lg font-medium ${
                mode === 'decrypt' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              Decrypt
            </button>
          </div>

          {mode === 'encrypt' ? (
            <>
              <textarea
                value={plainText}
                onChange={(e) => setPlainText(e.target.value)}
                placeholder="Enter plain text to encrypt"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 h-24 resize-none"
              />
              <button
                onClick={encryptText}
                disabled={!plainText || !keyPair}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-2 rounded-lg font-medium"
              >
                Encrypt Text
              </button>
              {cipherText && (
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-yellow-400">Encrypted Text</h4>
                  <div className="bg-gray-900 p-3 rounded font-mono text-xs break-all max-h-32 overflow-y-auto">
                    {cipherText}
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <textarea
                value={cipherText}
                onChange={(e) => setCipherText(e.target.value)}
                placeholder="Enter cipher text to decrypt"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 h-24 resize-none"
              />
              <button
                onClick={decryptText}
                disabled={!cipherText || !keyPair}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed py-2 rounded-lg font-medium"
              >
                Decrypt Text
              </button>
              {plainText && mode === 'decrypt' && (
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-green-400">Decrypted Text</h4>
                  <div className="bg-gray-900 p-3 rounded">{plainText}</div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default AsymmetricEncryption;