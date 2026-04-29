import { useRef, useState, useEffect } from 'react';

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set background to white
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.lineCap = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#0f172a';
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    setHasDrawn(true);
  };

  const stopDrawing = () => {
    if (isDrawing) setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="canvas-title">Canvas Interaction</h2>
        <p className="text-slate-600 mb-8">Test mouse events (mousedown, mousemove, mouseup) to draw a signature within a canvas element.</p>
        
        <div className="flex flex-col items-center">
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-2 bg-slate-50">
            <canvas
              ref={canvasRef}
              width={500}
              height={250}
              className="bg-white shadow-sm border border-slate-200 cursor-crosshair touch-none"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              data-testid="drawing-canvas"
            />
          </div>
          
          <div className="mt-6 flex items-center justify-between w-full max-w-[500px]">
            <div data-testid="canvas-status" className={`text-sm font-medium ${hasDrawn ? 'text-emerald-600' : 'text-slate-400'}`}>
              {hasDrawn ? 'Signature detected' : 'Awaiting signature...'}
            </div>
            
            <button 
              onClick={clearCanvas}
              disabled={!hasDrawn}
              data-testid="clear-canvas-btn"
              className="px-4 py-2 border border-slate-300 rounded-md text-slate-600 hover:bg-slate-100 disabled:opacity-50 transition"
            >
              Clear Canvas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
