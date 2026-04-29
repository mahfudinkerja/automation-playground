import { useState } from 'react';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export default function Toasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (type: Toast['type'], message: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 relative">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="toasts-title">Toasts & Notifications</h2>
        <p className="text-slate-600 mb-8">Test assertions against elements that temporarily appear in the DOM and then disappear automatically.</p>

        <div className="flex gap-4">
          <button
            onClick={() => addToast('success', 'Operation completed successfully')}
            data-testid="trigger-success-toast"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition"
          >
            Show Success
          </button>
          
          <button
            onClick={() => addToast('error', 'Failed to connect to server')}
            data-testid="trigger-error-toast"
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition"
          >
            Show Error
          </button>
          
          <button
            onClick={() => addToast('info', 'There is a new update available')}
            data-testid="trigger-info-toast"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Show Info
          </button>
        </div>
      </div>

      {/* Floating Toasts Container */}
      <div 
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-80"
        data-testid="toast-container"
      >
        {toasts.map(toast => (
          <div
            key={toast.id}
            data-testid={`toast-${toast.type}`}
            className={`p-4 rounded-lg shadow-lg flex items-center justify-between animate-in slide-in-from-right-8 fade-in duration-300 ${
              toast.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' :
              toast.type === 'error' ? 'bg-rose-50 text-rose-800 border border-rose-200' :
              'bg-blue-50 text-blue-800 border border-blue-200'
            }`}
          >
            <span className="text-sm font-medium">{toast.message}</span>
            <button 
              onClick={() => removeToast(toast.id)}
              className="p-1 hover:bg-black/5 rounded"
              data-testid="toast-close-btn"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
