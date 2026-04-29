import { useState, useRef } from 'react';
import type { MouseEvent } from 'react';

interface Point {
  x: number;
  y: number;
}

export default function Heatmap() {
  const [points, setPoints] = useState<Point[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Throttle slightly by storing fewer points
    if (Math.random() > 0.3) {
      setPoints(prev => [...prev.slice(-40), { x, y }]);
    }
  };

  const isCrossedLine = points.length > 5 && points.some(p => p.x > 300);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="heatmap-title">Cursor Mouse Movement</h2>
        <p className="text-slate-600 mb-8">Test <code>page.mouse.move(x, y, steps)</code>. Instant clicks won't trigger the complex trajectory tracking this page requires.</p>

        <div className="flex gap-4 mb-4">
          <div className="bg-slate-100 px-3 py-1 font-mono text-xs rounded text-slate-500">
            Trajectory Points: <span className="font-bold text-slate-800" data-testid="points-count">{points.length}</span>
          </div>
          <div className={`px-3 py-1 font-mono text-xs rounded font-bold ${isCrossedLine ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`} data-testid="crossed-boundary">
            {isCrossedLine ? 'Boundary Crossed!' : 'Stayed Left'}
          </div>
        </div>

        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="w-full h-[400px] bg-slate-900 rounded-xl relative overflow-hidden cursor-crosshair border-4 border-slate-900 shadow-inner"
          data-testid="heatmap-zone"
        >
          {points.map((p, i) => (
            <div 
              key={i}
              className="absolute w-4 h-4 bg-indigo-500 rounded-full mix-blend-screen opacity-50 blur-[2px] pointer-events-none"
              style={{ left: p.x - 8, top: p.y - 8, transition: 'all 0.1s ease' }}
            />
          ))}

          {/* Finish Line Area */}
          <div className="absolute top-0 bottom-0 right-0 w-[100px] border-l-2 border-dashed border-emerald-500 bg-emerald-500/10 flex items-center justify-center pointer-events-none">
            <span className="text-emerald-400 font-bold -rotate-90 whitespace-nowrap tracking-widest text-xs opacity-50">FINISH LINE</span>
          </div>

        </div>
      </div>
    </div>
  );
}
