import React, { useState, useEffect } from 'react';
import { IoCloseSharp } from 'react-icons/io5';
import { toast } from 'react-toastify';

const SettingsModal = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    if (isOpen) {
      const storedKey = localStorage.getItem('gemini_api_key');
      if (storedKey) setApiKey(storedKey);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!apiKey.trim()) {
      localStorage.removeItem('gemini_api_key');
      toast.info('API Key removed.');
    } else {
      localStorage.setItem('gemini_api_key', apiKey.trim());
      toast.success('Settings saved successfully!');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-md p-6 bg-white dark:bg-[#141319] border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl transition-all">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-800 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
        >
          <IoCloseSharp size={24} />
        </button>

        <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white tracking-tight">Settings</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Manage your preferences and API keys.</p>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Google Gemini API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#09090B] border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all shadow-inner"
              placeholder="Paste your Gemini API key here..."
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 leading-relaxed">
              Your key is stored securely in your browser's local storage and is never sent to our servers.
            </p>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 mt-4 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-bold text-lg shadow-[0_4px_14px_0_rgba(168,85,247,0.39)] hover:shadow-[0_6px_20px_rgba(168,85,247,0.23)] hover:scale-[1.02] transition-all active:scale-95"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
