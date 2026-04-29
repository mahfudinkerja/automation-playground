import { useState } from 'react';

export default function Dialogs() {
  const [result, setResult] = useState<string>('No actions taken yet');

  const triggerAlert = () => {
    window.alert('This is a blocking browser alert!');
    setResult('Alert dismissed');
  };

  const triggerConfirm = () => {
    const isOk = window.confirm('Do you want to proceed with this destructive action?');
    if (isOk) setResult('Confirmed: YES');
    else setResult('Confirmed: CANCEL');
  };

  const triggerPrompt = () => {
    const name = window.prompt('Please enter your secret agent code name:', 'Agent 007');
    if (name === null) setResult('Prompt cancelled');
    else setResult(`Prompt answered: ${name}`);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="dialogs-title">Native Window Dialogs</h2>
        <p className="text-slate-600 mb-8">Test your testing framework's ability to intercept <code>window.alert</code>, <code>confirm</code>, and <code>prompt</code>. If unhandled, these will freeze headless browsers.</p>

        <div className="flex gap-4 mb-8">
          <button 
            onClick={triggerAlert}
            data-testid="alert-btn"
            className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded shadow-sm"
          >
            Alert
          </button>
          <button 
            onClick={triggerConfirm}
            data-testid="confirm-btn"
            className="flex-1 py-3 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded shadow-sm"
          >
            Confirm
          </button>
          <button 
            onClick={triggerPrompt}
            data-testid="prompt-btn"
            className="flex-1 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded shadow-sm"
          >
            Prompt
          </button>
        </div>

        <div className="bg-slate-900 text-emerald-400 p-4 font-mono rounded overflow-hidden">
          <span className="text-slate-500 text-xs uppercase block mb-1">Execution Result:</span>
          <span data-testid="dialog-result">{result}</span>
        </div>

      </div>
    </div>
  );
}
