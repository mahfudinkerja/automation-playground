import { useState } from 'react';

export default function Sliders() {
  const [volume, setVolume] = useState(50);
  const [brightness, setBrightness] = useState(128);

  const rgbColor = `rgb(${brightness}, ${brightness}, ${brightness})`;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="sliders-title">Sliders & Range Inputs</h2>
        <p className="text-slate-600 mb-8">Test frameworks usually struggle with <code>&lt;input type="range"&gt;</code>. You may need to use `.invoke('val', X).trigger('change')` or coordinate precise mouse events.</p>

        <div className="space-y-10">
          
          {/* Volume Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="volume" className="font-semibold text-slate-700">Volume Setting</label>
              <span className="font-mono bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-sm" data-testid="volume-value">{volume}%</span>
            </div>
            <input 
              id="volume"
              type="range"
              min="0"
              max="100"
              step="1"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              data-testid="volume-slider"
            />
            {volume === 100 && (
               <div className="mt-2 text-rose-600 text-sm font-semibold" data-testid="max-volume-warning">Warning: Max Volume</div>
            )}
          </div>

          {/* Brightness / Color Slider */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg">
            <div className="flex justify-between items-center mb-4">
              <label htmlFor="brightness" className="font-semibold text-slate-700">Brightness (0-255)</label>
              <span className="font-mono text-slate-500 text-sm" data-testid="brightness-value">{brightness}</span>
            </div>
            
            <input 
              id="brightness"
              type="range"
              min="0"
              max="255"
              step="5"
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-600 mb-6"
              data-testid="brightness-slider"
            />

            <div 
              className="w-full h-24 rounded-lg shadow-inner border border-slate-300 transition-colors"
              style={{ backgroundColor: rgbColor }}
              data-testid="color-box"
            ></div>
          </div>

        </div>
      </div>
    </div>
  );
}
