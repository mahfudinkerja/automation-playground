import { useState } from 'react';

export default function Clipboard() {
  const [copyStatus, setCopyStatus] = useState('');
  const [pastedText, setPastedText] = useState('');

  const secretToken = 'ax9_Y2K_90210_BEEF';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(secretToken);
      setCopyStatus('Copied!');
      setTimeout(() => setCopyStatus(''), 2000);
    } catch (err) {
      setCopyStatus('Failed to copy');
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setPastedText(text);
    } catch (err) {
      setPastedText('Permission denied or clipboard empty');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="clipboard-title">Clipboard Access</h2>
        <p className="text-slate-600 mb-8">Test browser permissions for reading and writing to the system clipboard (`navigator.clipboard`).</p>

        <div className="space-y-8">
          
          {/* Copy to Clipboard */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg">
            <h3 className="font-semibold text-slate-700 mb-4">Write to Clipboard</h3>
            <div className="flex items-center gap-4">
              <code className="px-4 py-2 bg-slate-200 text-slate-800 font-mono rounded select-all" data-testid="secret-token">
                {secretToken}
              </code>
              <button 
                onClick={handleCopy}
                data-testid="copy-btn"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded shadow-sm"
              >
                Copy to Clipboard
              </button>
              {copyStatus && <span className="text-emerald-600 text-sm font-medium" data-testid="copy-status">{copyStatus}</span>}
            </div>
          </div>

          {/* Paste from Clipboard */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg">
            <h3 className="font-semibold text-slate-700 mb-4">Read from Clipboard</h3>
            <div className="space-y-4">
              <button 
                onClick={handlePaste}
                data-testid="paste-btn"
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium rounded shadow-sm"
              >
                Click to Paste
              </button>
              
              <div className="w-full">
                <label className="block text-xs uppercase text-slate-500 mb-1">Pasted Value:</label>
                <div 
                  className="w-full p-3 bg-white border border-slate-300 rounded text-slate-700 font-mono min-h-[46px]"
                  data-testid="pasted-result"
                >
                  {pastedText || <span className="text-slate-400 italic">No value pasted yet</span>}
                </div>
                {pastedText === secretToken && (
                  <div className="mt-2 text-emerald-600 text-sm font-bold" data-testid="paste-success">Token verified!</div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
