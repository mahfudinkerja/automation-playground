import { useState } from 'react';

export default function Charts() {
  const [hoveredSlice, setHoveredSlice] = useState<string | null>(null);

  // SVG Pie Chart Data
  const slices = [
    { id: 'Q1', color: '#6366f1', d: 'M150,150 L150,50 A100,100 0 0,1 236.6,100 L150,150 Z', val: '$45K' },
    { id: 'Q2', color: '#10b981', d: 'M150,150 L236.6,100 A100,100 0 0,1 200,236.6 L150,150 Z', val: '$60K' },
    { id: 'Q3', color: '#f59e0b', d: 'M150,150 L200,236.6 A100,100 0 0,1 63.4,200 L150,150 Z', val: '$30K' },
    { id: 'Q4', color: '#ef4444', d: 'M150,150 L63.4,200 A100,100 0 0,1 150,50 L150,150 Z', val: '$85K' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="charts-title">SVG Visualizations</h2>
        <p className="text-slate-600 mb-8">Test finding and hovering over specific <code>&lt;path&gt;</code> elements within an <code>&lt;svg&gt;</code> tag. Normal text assertions won't work on vectors.</p>

        <div className="flex flex-col items-center p-8 bg-slate-50 border border-slate-200 rounded-lg relative">
          
          <svg width="300" height="300" viewBox="0 0 300 300" className="drop-shadow-lg" data-testid="svg-chart">
            {slices.map((slice) => (
              <path
                key={slice.id}
                d={slice.d}
                fill={slice.color}
                onMouseEnter={() => setHoveredSlice(slice.id)}
                onMouseLeave={() => setHoveredSlice(null)}
                data-testid={`slice-${slice.id.toLowerCase()}`}
                className="transition-opacity duration-200 cursor-pointer hover:opacity-80 stroke-white stroke-2"
              />
            ))}
            
            {/* Center Hole for Donut Look */}
            <circle cx="150" cy="150" r="50" fill="#f8fafc" />
            
            <text x="150" y="155" textAnchor="middle" className="text-sm font-bold fill-slate-700 pointer-events-none">
              REVENUE
            </text>
          </svg>

          {/* Interactive Tooltip entirely driven by SVG hovering */}
          <div className="absolute top-8 right-8 w-32 bg-white p-4 border border-slate-200 rounded shadow text-center min-h-[85px]">
            {hoveredSlice ? (
              <div data-testid="chart-tooltip">
                <div className="text-xs text-slate-500 font-bold uppercase">{hoveredSlice}</div>
                <div className="text-xl font-black text-slate-800 mt-1">{slices.find(s => s.id === hoveredSlice)?.val}</div>
              </div>
            ) : (
              <div className="text-xs text-slate-400 mt-3" data-testid="chart-tooltip-empty">Hover over slices</div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
