import { useState, useRef } from 'react';

// Generates 100,000 items
const ITEM_COUNT = 100000;
const ITEM_HEIGHT = 40; // Pixels
const CONTAINER_HEIGHT = 400; // Pixels
const TOTAL_HEIGHT = ITEM_COUNT * ITEM_HEIGHT;

export default function VirtualList() {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (containerRef.current) {
      setScrollTop(containerRef.current.scrollTop);
    }
  };

  // Calculate which items are visible
  const startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - 5);
  const endIndex = Math.min(ITEM_COUNT - 1, startIndex + Math.ceil(CONTAINER_HEIGHT / ITEM_HEIGHT) + 10);

  const visibleItems = [];
  for (let i = startIndex; i <= endIndex; i++) {
    visibleItems.push(i);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="virtual-list-title">Virtualization</h2>
        <p className="text-slate-600 mb-6">Test finding an element in a list of 100,000 items. Elements are unmounted when slightly off-screen.</p>

        <div className="flex gap-4">
          <div className="flex-1 bg-slate-100 p-4 rounded-lg">
             <div className="font-semibold text-slate-700 text-sm mb-1">Target Element:</div>
             <code className="text-indigo-600 font-bold bg-indigo-50 px-2 py-1 rounded select-all">#Row_99500</code>
          </div>
          <div className="flex-1 bg-slate-100 p-4 rounded-lg">
             <div className="font-semibold text-slate-700 text-sm mb-1">DOM Nodes:</div>
             <code className="text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded">{visibleItems.length} Rendered</code>
          </div>
        </div>

        <div 
          ref={containerRef}
          onScroll={handleScroll}
          className="mt-8 border border-slate-300 rounded-lg bg-slate-50 relative overflow-y-auto"
          style={{ height: CONTAINER_HEIGHT }}
          data-testid="virtual-scroll-container"
        >
          {/* Ghost element to establish scroll height */}
          <div style={{ height: TOTAL_HEIGHT, position: 'relative' }}>
            {visibleItems.map(index => {
              const transformY = index * ITEM_HEIGHT;
              const isTarget = index === 99500;
              return (
                <div 
                  key={index}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: ITEM_HEIGHT,
                    transform: `translateY(${transformY}px)`
                  }}
                  className={`flex items-center px-6 border-b border-slate-200 text-sm ${isTarget ? 'bg-amber-100 font-bold text-amber-900' : 'bg-white text-slate-700 hover:bg-slate-50'}`}
                  data-testid={`virtual-row-${index}`}
                >
                  <span className="w-24 font-mono text-slate-400">#{index}</span>
                  <span>Data Row {index} {isTarget && '🏆 (TARGET ACQUIRED)'}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
