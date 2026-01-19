import { useState,useEffect } from "react";
const SettingsModal = ({ isOpen, onClose }) => {
  const [devices, setDevices] = useState({ video: [], audio: [] });

  // Get list of available hardware
  useEffect(() => {
    if (isOpen) {
      navigator.mediaDevices.enumerateDevices().then(deviceInfos => {
        const video = deviceInfos.filter(d => d.kind === 'videoinput');
        const audio = deviceInfos.filter(d => d.kind === 'audioinput');
        setDevices({ video, audio });
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center">
            <Settings className="mr-2 text-emerald-400" size={20} />
            Device Settings
          </h2>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Camera Selection */}
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2 flex items-center">
              <Video size={16} className="mr-2" /> Camera
            </label>
            <select className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 text-sm focus:ring-emerald-500 focus:border-emerald-500">
              {devices.video.map(d => (
                <option key={d.deviceId} value={d.deviceId}>{d.label || `Camera ${d.deviceId.slice(0,5)}`}</option>
              ))}
            </select>
          </div>

          {/* Microphone Selection */}
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-2 flex items-center">
              <Mic size={16} className="mr-2" /> Microphone
            </label>
            <select className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 text-sm">
              {devices.audio.map(d => (
                <option key={d.deviceId} value={d.deviceId}>{d.label || `Mic ${d.deviceId.slice(0,5)}`}</option>
              ))}
            </select>
            {/* Visual Audio Meter Placeholder */}
            <div className="mt-3 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-1/3 animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-zinc-800/50 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};