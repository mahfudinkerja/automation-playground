import { useState, useEffect } from 'react';

export default function Keyboard() {
  const [keysPressed, setKeysPressed] = useState<string[]>([]);
  const [konami, setKonami] = useState(false);

  useEffect(() => {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      setKeysPressed((prev) => [...prev.slice(-9), e.key]);

      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setKonami(true);
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="keyboard-title">Keyboard Events</h2>
        <p className="text-slate-600 mb-8">Test synthetic keyboard events (type, press, hold) at a document level.</p>

        <div className="bg-slate-900 text-green-400 font-mono p-6 rounded-lg min-h-[150px] mb-8 shadow-inner relative">
          <div className="absolute top-2 right-4 text-xs text-slate-500">Document Key Logger</div>
          <div className="flex flex-wrap gap-2" data-testid="key-log-container">
            {keysPressed.length === 0 ? (
              <span className="text-slate-600">Press any key...</span>
            ) : (
              keysPressed.map((key, i) => (
                <span key={i} className="bg-slate-800 px-2 py-1 rounded text-sm" data-testid={`key-${key}`}>
                  {key}
                </span>
              ))
            )}
          </div>
        </div>

        <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-semibold text-yellow-800 mb-2">Secret Code Challenge</h3>
          <p className="text-sm text-yellow-700 mb-4">Enter the Konami code to unlock the secret.</p>
          <div className="flex gap-1 mb-4 opacity-50">
            {['↑', '↑', '↓', '↓', '←', '→', '←', '→', 'b', 'a'].map((k, i) => (
              <kbd key={i} className="px-2 py-0.5 border border-yellow-400 rounded bg-yellow-100 text-yellow-800 text-xs font-mono">{k}</kbd>
            ))}
          </div>

          {konami ? (
            <div data-testid="secret-unlocked" className="p-4 bg-emerald-500 text-white font-bold rounded-lg animate-bounce text-center shadow-lg">
              🎮 CHEAT CODE ACTIVATED! 🎮
            </div>
          ) : (
            <div data-testid="secret-locked" className="text-slate-500 text-sm font-medium italic">
              Locked...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
