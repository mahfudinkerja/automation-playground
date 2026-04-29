import { useState } from 'react';

export default function UserMedia() {
  const [streamData, setStreamData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const requestCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      setStreamData(`Stream active: ${stream.id}`);
      // Usually you'd pipe to a <video>, we just log the ID for testing
    } catch (err: any) {
      setError(`Permission denied or device missing: ${err.message}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="usermedia-title">Webcam & Microphone</h2>
        <p className="text-slate-600 mb-8">Test browser capability launching. Automation tools must explicitly grant user media permissions or provide a fake media stream via browser launch arguments (e.g. <code>--use-fake-ui-for-media-stream</code>).</p>

        <div className="text-center p-8 bg-slate-50 border rounded-lg">
          <button 
            onClick={requestCamera}
            data-testid="request-camera-btn"
            className="px-6 py-3 bg-slate-800 text-white font-bold rounded shadow-lg hover:bg-slate-900 transition"
          >
            Launch Web Camera
          </button>

          {streamData && (
            <div data-testid="stream-success" className="mt-6 p-4 bg-emerald-100 text-emerald-800 rounded font-mono font-bold text-sm">
              {streamData}
            </div>
          )}

          {error && (
            <div data-testid="stream-error" className="mt-6 p-4 bg-rose-100 text-rose-800 rounded font-mono font-bold text-sm">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
