import { useState } from 'react';

export default function Animations() {
  const [clicked, setClicked] = useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-8 overflow-hidden">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="animations-title">Infinite CSS Animations</h2>
        <p className="text-slate-600 mb-8">Test auto-waiting algorithms. Some frameworks get stuck infinitely waiting for `animationend` if an element is bouncing constantly.</p>

        <div className="h-[400px] relative bg-slate-900 border border-slate-200 rounded-lg overflow-hidden flex items-center justify-center">
          
          <button 
            onClick={() => setClicked(true)}
            data-testid="moving-target"
            // We use keyframes defined in index.css (or inline style) to spin and move 
            // the button constantly so it never settles into a final layout state.
            className="absolute px-6 py-4 bg-emerald-500 rounded-full font-black text-white shadow-xl hover:bg-emerald-400 focus:outline-none"
            style={{
              animation: 'spin-and-bounce 3s linear infinite',
              // Note: you will need to add @keyframes spin-and-bounce to index.css
            }}
          >
            CATCH ME
          </button>

          {clicked && (
            <div data-testid="animation-caught" className="absolute top-4 left-4 bg-white px-4 py-2 font-bold text-emerald-600 rounded">
              LOCKED & CAUGHT!
            </div>
          )}

        </div>
      </div>
      
      {/* Inline style for the animation keyframes directly here for component portability */}
      <style>{`
        @keyframes spin-and-bounce {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(100px, -50px) rotate(90deg); }
          50% { transform: translate(0, -100px) rotate(180deg); }
          75% { transform: translate(-100px, -50px) rotate(270deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
