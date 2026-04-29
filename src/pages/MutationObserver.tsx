import { useState } from 'react';

export default function MutationObserverPage() {
  const [dataState, setDataState] = useState<'idle' | 'processing' | 'completed'>('idle');

  const startMutationProcess = () => {
    setDataState('processing');
    
    // Simulate a silent internal attribute update that takes 3.5 seconds
    // No network requests are made, so network idling assertions won't help here
    setTimeout(() => {
      setDataState('completed');
    }, 3500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="mutation-title">Silent DOM Mutations</h2>
        <p className="text-slate-600 mb-8">Test waiting for element attributes to change without network activity. Your framework must observe the DOM and wait for a customized <code>data-*</code> attribute to flip.</p>

        <div className="bg-indigo-50 p-8 border border-indigo-200 rounded-lg flex flex-col items-center">
          
          <button 
            onClick={startMutationProcess}
            disabled={dataState !== 'idle'}
            data-testid="start-mutation-btn"
            className="mb-8 px-6 py-3 bg-indigo-600 text-white font-bold rounded shadow disabled:opacity-50 transition"
          >
            Start Background DOM Computation
          </button>

          {/* The target block. Notice how the visual text doesn't change, only the data-* attribute! */}
          <div 
            data-testid="mutation-target"
            data-process-status={dataState}
            className={`w-full max-w-[300px] h-24 rounded-lg flex items-center justify-center font-black tracking-widest text-white shadow-inner transition-colors duration-200 ${
              dataState === 'idle' ? 'bg-slate-700' :
              dataState === 'processing' ? 'bg-amber-500' :
              'bg-emerald-500'
            }`}
          >
            OBSERVE MY ATTRIBUTES
          </div>
          
          <div className="mt-4 text-xs font-mono text-slate-500 bg-white px-3 py-1 rounded border">
            Current Status Attr: <span className="font-bold text-slate-800">"{dataState}"</span>
          </div>

        </div>

      </div>
    </div>
  );
}
