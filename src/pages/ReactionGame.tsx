import { useState, useRef, useEffect } from 'react';

export default function ReactionGame() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [targetVisible, setTargetVisible] = useState(false);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [failure, setFailure] = useState(false);
  
  const startTimeRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startGame = () => {
    setIsPlaying(true);
    setTargetVisible(false);
    setReactionTime(null);
    setFailure(false);

    // Random delay between 1s and 4s
    const delay = Math.floor(Math.random() * 3000) + 1000;
    
    timerRef.current = setTimeout(() => {
      setTargetVisible(true);
      startTimeRef.current = performance.now();
    }, delay);
  };

  const handleTargetClick = () => {
    if (!targetVisible) {
      // Clicked too early
      setFailure(true);
      setIsPlaying(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    } else {
      // Clicked successfully
      const end = performance.now();
      setReactionTime(Math.round(end - startTimeRef.current));
      setIsPlaying(false);
      setTargetVisible(false);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="game-title">Reaction Test Game</h2>
        <p className="text-slate-600 mb-8">Test your automation tool's polling performance. It must wait for the box to turn green, then click it instantly. If it clicks too early, it fails.</p>

        <div className="flex flex-col items-center">
          {!isPlaying && reactionTime === null && !failure && (
            <button 
              onClick={startGame}
              data-testid="start-game-btn"
              className="px-8 py-4 bg-indigo-600 text-white font-bold text-xl rounded-xl hover:bg-indigo-700 shadow-xl transition-transform hover:scale-105 active:scale-95"
            >
              Start Mission
            </button>
          )}

          {isPlaying && (
            <div 
              onClick={handleTargetClick}
              data-testid={targetVisible ? 'target-active' : 'target-waiting'}
              className={`w-64 h-64 flex items-center justify-center rounded-2xl cursor-pointer transition-colors select-none ${
                targetVisible ? 'bg-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.5)]' : 'bg-rose-500'
              }`}
            >
              <span className="text-white font-bold text-2xl tracking-widest text-center px-4 pointer-events-none">
                {targetVisible ? 'CLICK NOW!' : 'WAIT FOR GREEN...'}
              </span>
            </div>
          )}

          {!isPlaying && reactionTime !== null && (
            <div className="text-center animate-in zoom-in">
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Reaction Time</div>
              <div className="text-6xl font-black text-indigo-600 mb-6" data-testid="reaction-time-result">{reactionTime} ms</div>
              <button onClick={startGame} data-testid="retry-btn" className="text-indigo-600 font-semibold hover:underline">Try Again</button>
            </div>
          )}

          {failure && (
            <div className="text-center animate-in shake">
               <div className="text-rose-600 font-bold text-xl mb-4" data-testid="game-failed">FAILED! You clicked too early!</div>
               <button onClick={startGame} data-testid="retry-btn" className="text-slate-600 font-semibold hover:underline border px-4 py-2 rounded">Retry</button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
