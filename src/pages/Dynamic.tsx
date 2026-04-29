import { useState } from 'react';

export default function Dynamic() {
  const [showElement, setShowElement] = useState(false);
  const [btnText, setBtnText] = useState('Start Delayed Reveal');
  const [isLoading, setIsLoading] = useState(false);

  const handleReveal = () => {
    setIsLoading(true);
    setBtnText('Processing...');
    setTimeout(() => {
      setShowElement(true);
      setIsLoading(false);
      setBtnText('Done!');
    }, 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="dynamic-title">Dynamic Elements</h2>
        <p className="text-slate-600 mb-6">Test automation handling of delayed elements and state changes.</p>
        
        <div className="p-6 bg-slate-50 border border-slate-100 rounded-lg">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div>
              <h3 className="font-medium text-slate-800">Delayed Element Reveal</h3>
              <p className="text-sm text-slate-500 mt-1">Element will appear exactly 3 seconds after clicking the button.</p>
            </div>
            <button
              onClick={handleReveal}
              disabled={isLoading || showElement}
              data-testid="reveal-btn"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium rounded-lg transition-colors min-w-[160px] text-center"
            >
              {btnText}
            </button>
          </div>

          {isLoading && (
            <div className="mt-6 flex items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-lg">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" data-testid="loading-indicator"></div>
            </div>
          )}

          {showElement && (
            <div className="mt-6 p-6 bg-emerald-50 border border-emerald-200 rounded-lg flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
              <span className="text-emerald-600 font-bold text-xl mb-2" data-testid="hidden-message">
                🎉 Surprise! I am now visible.
              </span>
              <button 
                onClick={() => {
                  setShowElement(false);
                  setBtnText('Start Delayed Reveal');
                }}
                className="text-sm text-emerald-700 underline mt-2"
                data-testid="reset-reveal-btn"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
