import { useState, useEffect } from 'react';

export default function StaleElements() {
  const [renderCount, setRenderCount] = useState(0);

  useEffect(() => {
    // Aggressively re-render the button component every 500ms
    const interval = setInterval(() => {
      setRenderCount(prev => prev + 1);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="stale-title">Stale DOM Elements</h2>
        <p className="text-slate-600 mb-8">Test framework resilience against "Detached DOM" exceptions. The primary interface is forcibly unmounted and re-mounted continuously. Holding a variable reference to elements here will break scripts.</p>

        <div className="bg-rose-50 text-center p-12 border border-rose-200 rounded-lg shadow-sm">
          {/* We use key={renderCount} to forcefully destroy and recreate the DOM node. 
              This causes standard testing tools that cache elements to throw Error: element is detached from DOM */}
          <button 
            key={renderCount}
            data-testid="stale-button"
            className="px-8 py-4 bg-rose-600 text-white font-black rounded-lg hover:bg-rose-700 active:scale-95 transition"
            onClick={() => alert('Caught the stale button!')}
          >
            I AVOID CAPTURE
          </button>
          
          <div className="mt-6 text-xs text-rose-500 font-mono tracking-widest uppercase">
            Destroyed & Recreated: {renderCount} times
          </div>
        </div>

      </div>
    </div>
  );
}
