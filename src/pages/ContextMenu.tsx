import { useState, MouseEvent } from 'react';

export default function ContextMenu() {
  const [menuPos, setMenuPos] = useState<{ x: number, y: number } | null>(null);
  const [actionDone, setActionDone] = useState<string | null>(null);

  const handleContextMenu = (e: MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setMenuPos({ x: e.clientX, y: e.clientY });
  };

  const handleClickOutside = () => {
    if (menuPos) setMenuPos(null);
  };

  const handleDoubleClick = () => {
    setActionDone('Double Click Registered');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8" onClick={handleClickOutside}>
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="context-menu-title">Right Cliks & Double Clicks</h2>
        <p className="text-slate-600 mb-8">Test advanced pointer events. Right click the zone to open a custom context menu. Double click the distinct box to trigger an action.</p>

        <div className="grid grid-cols-2 gap-6 relative">
          
          <div 
            onContextMenu={handleContextMenu}
            data-testid="right-click-zone"
            className="h-48 bg-indigo-50 border-2 border-indigo-200 border-dashed rounded-lg flex items-center justify-center text-indigo-500 font-bold select-none cursor-context-menu"
          >
            RIGHT CLICK ME
          </div>

          <div 
            onDoubleClick={handleDoubleClick}
            data-testid="double-click-zone"
            className="h-48 bg-rose-50 border-2 border-rose-200 border-dashed rounded-lg flex items-center justify-center text-rose-500 font-bold select-none cursor-pointer hover:bg-rose-100 transition"
          >
            DOUBLE CLICK ME
          </div>

          {/* Custom Context Menu Portal Overlay */}
          {menuPos && (
            <div 
              style={{ top: menuPos.y - 120, left: menuPos.x - 200 }} 
              className="fixed bg-white shadow-xl border border-slate-200 rounded-lg py-2 w-48 z-50 text-sm"
              data-testid="custom-context-menu"
            >
              <button 
                className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700"
                onClick={() => setActionDone('Inspected Context')}
                data-testid="context-item-1"
              >
                Inspect Element
              </button>
              <button 
                className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700"
                onClick={() => setActionDone('Copied Asset')}
                data-testid="context-item-2"
              >
                Copy Image Address
              </button>
            </div>
          )}
        </div>

        {actionDone && (
          <div className="mt-8 p-4 bg-slate-900 text-emerald-400 font-mono font-bold rounded" data-testid="action-result">
            {actionDone}
          </div>
        )}

      </div>
    </div>
  );
}
