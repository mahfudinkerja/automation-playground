import { useState, useEffect, useRef } from 'react';

export default function Autosave() {
  const [content, setContent] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (content === '') return;
    
    setSaveStatus('saving');
    
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      // Simulate network request
      setTimeout(() => {
        setSaveStatus('saved');
        // Clear saved status after 2s
        setTimeout(() => setSaveStatus('idle'), 2000);
      }, 800);
    }, 1000); // 1s Debounce

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [content]);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800" data-testid="autosave-title">Autosaving Editor</h2>
          
          <div className="flex items-center" data-testid="save-status-container">
            {saveStatus === 'saving' && (
               <span className="flex items-center gap-1 text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded" data-testid="status-saving">
                 <div className="w-3 h-3 border-2 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
                 Saving...
               </span>
            )}
            {saveStatus === 'saved' && (
               <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded" data-testid="status-saved">
                 <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                 </svg>
                 Saved to Cloud
               </span>
            )}
          </div>
        </div>

        <p className="text-slate-600 mb-8">Test debounced actions. Type in the text area below. It will automatically save 1 second after you stop typing.</p>

        <textarea 
          value={content}
          onChange={(e) => setContent(e.target.value)}
          data-testid="editor-textarea"
          className="w-full h-48 p-4 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm leading-relaxed"
          placeholder="Start typing your notes here..."
        />
      </div>
    </div>
  );
}
