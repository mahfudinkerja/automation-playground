import { useState } from 'react';

export default function Permissions() {
  const [notificationStatus, setNotificationStatus] = useState<NotificationPermission | 'unknown'>('unknown');
  const [cameraStatus, setCameraStatus] = useState<'pending' | 'granted' | 'denied'>('pending');

  const requestNotifications = async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support notifications.');
      return;
    }
    const permission = await Notification.requestPermission();
    setNotificationStatus(permission);
  };

  const requestCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setCameraStatus('granted');
      // Stop the stream immediately, we just wanted permission
      stream.getTracks().forEach(track => track.stop());
    } catch (err) {
      setCameraStatus('denied');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="permissions-title">Browser Permissions</h2>
        <p className="text-slate-600 mb-8">System prompts cannot be clicked by standard DOM testing. Test automation configs (e.g. `chromium.args`) to auto-grant or auto-deny permissions.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Notifications */}
          <div className="flex flex-col items-center bg-slate-50 p-6 rounded-lg border border-slate-200 text-center">
            <svg className="w-12 h-12 text-blue-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <h3 className="font-semibold text-slate-800 mb-2">Push Notifications</h3>
            <button 
              onClick={requestNotifications}
              data-testid="req-notify-btn"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow-sm text-sm font-medium mb-4"
            >
              Request Access
            </button>
            <div className="text-sm font-semibold text-slate-600" data-testid="notify-status">
              Status: <span className={notificationStatus === 'granted' ? 'text-emerald-600' : notificationStatus === 'denied' ? 'text-rose-600' : 'text-slate-400 uppercase'}>{notificationStatus}</span>
            </div>
          </div>

          {/* Camera */}
          <div className="flex flex-col items-center bg-slate-50 p-6 rounded-lg border border-slate-200 text-center">
            <svg className="w-12 h-12 text-pink-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h3 className="font-semibold text-slate-800 mb-2">Camera / WebRTC</h3>
            <button 
              onClick={requestCamera}
              data-testid="req-camera-btn"
              className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded shadow-sm text-sm font-medium mb-4"
            >
              Request Access
            </button>
            <div className="text-sm font-semibold text-slate-600" data-testid="camera-status">
              Status: <span className={cameraStatus === 'granted' ? 'text-emerald-600 uppercase' : cameraStatus === 'denied' ? 'text-rose-600 uppercase' : 'text-slate-400 uppercase'}>{cameraStatus}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
