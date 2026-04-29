import { useState, useEffect, useRef } from 'react';

export default function WebWorker() {
  const [result, setResult] = useState<number | null>(null);
  const [computing, setComputing] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    // Create an inline worker from a Blob so we don't have to serve an external JS file
    const code = `
      self.onmessage = function(e) {
        let count = 0;
        // Artificial heavy computation
        for(let i = 0; i < e.data * 40000000; i++) {
          count += 1;
        }
        self.postMessage(count);
      };
    `;
    const blob = new Blob([code], { type: 'application/javascript' });
    workerRef.current = new Worker(URL.createObjectURL(blob));

    workerRef.current.onmessage = (e) => {
      setResult(e.data);
      setComputing(false);
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const startWorker = () => {
    setComputing(true);
    setResult(null);
    workerRef.current?.postMessage(100);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="worker-title">Background Web Workers</h2>
        <p className="text-slate-600 mb-8">Test threaded background jobs. A heavy computation is run in a Web Worker, not blocking the UI thread. The bot must wait for the async `postMessage` callback.</p>

        <div className="flex flex-col items-center p-8 bg-slate-50 border rounded-lg">
          <button 
            onClick={startWorker}
            disabled={computing}
            data-testid="start-worker-btn"
            className="px-6 py-3 bg-indigo-600 text-white font-bold rounded shadow disabled:opacity-50 transition"
          >
            {computing ? 'Computing in Background Thread...' : 'Start Heavy Computation'}
          </button>

          {/* Simple animated spinner to prove UI thread is NOT blocked */}
          {computing && (
            <div className="mt-6 w-8 h-8 border-4 border-slate-300 border-t-indigo-600 rounded-full animate-spin" data-testid="worker-spinner" />
          )}

          {result !== null && (
            <div data-testid="worker-result" className="mt-8 text-2xl font-black text-emerald-600">
              Calculation complete: {result.toLocaleString()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
