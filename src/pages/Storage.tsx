import { useState, useEffect } from 'react';

export default function Storage() {
  const [localVal, setLocalVal] = useState('');
  const [sessionVal, setSessionVal] = useState('');
  const [savedLocal, setSavedLocal] = useState('');
  const [savedSession, setSavedSession] = useState('');

  useEffect(() => {
    setSavedLocal(localStorage.getItem('qa_local_key') || '');
    setSavedSession(sessionStorage.getItem('qa_session_key') || '');
  }, []);

  const saveLocal = () => {
    localStorage.setItem('qa_local_key', localVal);
    setSavedLocal(localVal);
  };

  const saveSession = () => {
    sessionStorage.setItem('qa_session_key', sessionVal);
    setSavedSession(sessionVal);
  };

  const clearStorage = () => {
    localStorage.removeItem('qa_local_key');
    sessionStorage.removeItem('qa_session_key');
    setSavedLocal('');
    setSavedSession('');
    setLocalVal('');
    setSessionVal('');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800" data-testid="storage-title">Web Storage</h2>
          <button 
            onClick={clearStorage}
            data-testid="clear-storage-btn"
            className="text-sm px-4 py-2 border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-lg transition"
          >
            Clear All
          </button>
        </div>
        <p className="text-slate-600 mb-8">Test setting and reading from <code>localStorage</code> and <code>sessionStorage</code>.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Local Storage */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-4">
            <h3 className="font-semibold text-slate-800 flex items-center justify-between">
              Local Storage
              {savedLocal && <span className="w-2 h-2 rounded-full bg-emerald-500"></span>}
            </h3>
            <p className="text-xs text-slate-500">Persists across browser sessions.</p>
            
            <div>
              <input 
                type="text" 
                value={localVal}
                onChange={(e) => setLocalVal(e.target.value)}
                data-testid="local-input"
                className="w-full px-3 py-2 border border-slate-300 rounded mb-2"
                placeholder="Enter value..."
              />
              <button 
                onClick={saveLocal}
                data-testid="save-local-btn"
                className="px-4 py-2 bg-slate-800 text-white text-sm rounded hover:bg-slate-700 w-full"
              >
                Save
              </button>
            </div>
            
            <div className="pt-4 border-t border-slate-200">
              <span className="text-xs text-slate-500 uppercase">Current Value:</span>
              <div 
                data-testid="local-val-display" 
                className="font-mono mt-1 text-sm bg-white p-2 border border-slate-200 rounded min-h-[36px] overflow-hidden"
              >
                {savedLocal || <span className="text-slate-400 italic">null</span>}
              </div>
            </div>
          </div>

          {/* Session Storage */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-4">
            <h3 className="font-semibold text-slate-800 flex items-center justify-between">
              Session Storage
              {savedSession && <span className="w-2 h-2 rounded-full bg-emerald-500"></span>}
            </h3>
            <p className="text-xs text-slate-500">Cleared when page tab is closed.</p>
            
            <div>
              <input 
                type="text" 
                value={sessionVal}
                onChange={(e) => setSessionVal(e.target.value)}
                data-testid="session-input"
                className="w-full px-3 py-2 border border-slate-300 rounded mb-2"
                placeholder="Enter value..."
              />
              <button 
                onClick={saveSession}
                data-testid="save-session-btn"
                className="px-4 py-2 bg-slate-800 text-white text-sm rounded hover:bg-slate-700 w-full"
              >
                Save
              </button>
            </div>
            
            <div className="pt-4 border-t border-slate-200">
              <span className="text-xs text-slate-500 uppercase">Current Value:</span>
              <div 
                data-testid="session-val-display" 
                className="font-mono mt-1 text-sm bg-white p-2 border border-slate-200 rounded min-h-[36px] overflow-hidden"
              >
                {savedSession || <span className="text-slate-400 italic">null</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
