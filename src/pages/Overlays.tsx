import { useState } from 'react';

export default function Overlays() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalResult, setModalResult] = useState('');

  const handleNativeAlert = () => {
    window.alert('This is a native browser alert!');
  };

  const handleNativeConfirm = () => {
    const result = window.confirm('Please confirm this action.');
    setModalResult(result ? 'Confirmed' : 'Cancelled');
  };

  const handleNativePrompt = () => {
    const result = window.prompt('Enter your name:');
    if (result !== null) {
      setModalResult(`Hello, ${result}!`);
    } else {
      setModalResult('Prompt cancelled');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="overlays-title">Overlays & Alerts</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Native Alerts */}
          <div>
            <h3 className="text-lg font-semibold text-slate-700 mb-4 border-b pb-2">Native Browser Dialogs</h3>
            <div className="space-y-3">
              <button
                onClick={handleNativeAlert}
                data-testid="native-alert-btn"
                className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors font-medium text-slate-700"
              >
                Trigger Native Alert
              </button>
              <button
                onClick={handleNativeConfirm}
                data-testid="native-confirm-btn"
                className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors font-medium text-slate-700"
              >
                Trigger Native Confirm
              </button>
              <button
                onClick={handleNativePrompt}
                data-testid="native-prompt-btn"
                className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors font-medium text-slate-700"
              >
                Trigger Native Prompt
              </button>
            </div>
            {modalResult && (
              <div className="mt-4 p-3 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium border border-indigo-100" data-testid="dialog-result">
                Result: {modalResult}
              </div>
            )}
          </div>

          {/* Custom Modals */}
          <div>
            <h3 className="text-lg font-semibold text-slate-700 mb-4 border-b pb-2">Custom DOM Modals</h3>
            <p className="text-sm text-slate-500 mb-4">Unlike native dialogs, this modal exists in the DOM and can be inspected.</p>
            <button
              onClick={() => setIsModalOpen(true)}
              data-testid="open-modal-btn"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-sm"
            >
              Open Custom Modal
            </button>
          </div>
        </div>
      </div>

      {/* Custom Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm" data-testid="modal-overlay">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full animate-in zoom-in-95 duration-200" data-testid="custom-modal">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900" data-testid="modal-title">Terms of Service</h3>
            </div>
            <div className="p-6">
              <p className="text-slate-600">Please accept the newly updated terms of service to continue using the playground.</p>
            </div>
            <div className="p-6 pt-0 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                data-testid="modal-cancel-btn"
                className="px-4 py-2 font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                data-testid="modal-accept-btn"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-sm"
              >
                Accept Terms
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
