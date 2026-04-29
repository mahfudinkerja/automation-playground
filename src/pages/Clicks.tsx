import { useState } from 'react';

export default function Clicks() {
  const [doubleClickStatus, setDoubleClickStatus] = useState('Waiting...');
  const [contextMenuStatus, setContextMenuStatus] = useState('Waiting...');
  const [shiftClickStatus, setShiftClickStatus] = useState('Waiting...');

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="clicks-title">Advanced Clicks</h2>
        <p className="text-slate-600 mb-8">Not all clicks are the same. Test double-clicking, right-clicking (context menu), and modifier keys.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Double Click */}
          <div className="flex flex-col border border-slate-200 rounded-lg overflow-hidden">
            <div 
              onDoubleClick={() => setDoubleClickStatus('Double Clicked!')}
              className="px-6 py-12 bg-indigo-50 border-b border-slate-200 text-center cursor-pointer select-none hover:bg-indigo-100 transition"
              data-testid="double-click-area"
            >
              <h3 className="font-bold text-indigo-900">Double Click Me</h3>
            </div>
            <div className="p-3 bg-slate-50 text-center text-sm font-medium" data-testid="double-click-result">
              {doubleClickStatus}
            </div>
          </div>

          {/* Right Click */}
          <div className="flex flex-col border border-slate-200 rounded-lg overflow-hidden">
            <div 
              onContextMenu={(e) => {
                e.preventDefault();
                setContextMenuStatus('Context Menu Opened!');
              }}
              className="px-6 py-12 bg-emerald-50 border-b border-slate-200 text-center cursor-context-menu select-none hover:bg-emerald-100 transition"
              data-testid="right-click-area"
            >
              <h3 className="font-bold text-emerald-900">Right Click Me</h3>
            </div>
            <div className="p-3 bg-slate-50 text-center text-sm font-medium" data-testid="right-click-result">
              {contextMenuStatus}
            </div>
          </div>

          {/* Shift Click */}
          <div className="flex flex-col border border-slate-200 rounded-lg overflow-hidden">
            <div 
              onClick={(e) => {
                if (e.shiftKey) setShiftClickStatus('Shift + Click Success!');
                else setShiftClickStatus('Failed (Hold Shift!)');
              }}
              className="px-6 py-12 bg-amber-50 border-b border-slate-200 text-center cursor-pointer select-none hover:bg-amber-100 transition"
              data-testid="shift-click-area"
            >
              <h3 className="font-bold text-amber-900">Shift + Click Me</h3>
            </div>
            <div className="p-3 bg-slate-50 text-center text-sm font-medium" data-testid="shift-click-result">
              {shiftClickStatus}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
