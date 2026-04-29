import { useState, useEffect, useRef } from 'react';

export default function Intersection() {
  const [isVisible, setIsVisible] = useState(false);
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 1.0 } // Must be fully visible
    );

    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="intersection-title">Intersection Observers</h2>
        <p className="text-slate-600 mb-8">This page tests lazy rendering. A component at the bottom of a scrolling container prevents assertion until it is fully visible in the DOM viewport.</p>

        <div className="h-[300px] overflow-y-scroll bg-slate-100 border rounded-lg relative" data-testid="scroll-container">
          <div className="h-[1000px] p-8 text-center text-slate-400 font-bold border-dashed border-2 border-slate-300 mx-4 mt-4 relative">
            Keep scrolling down...
            
            <div className="absolute top-[300px] w-full left-0">↓</div>
            <div className="absolute top-[600px] w-full left-0">↓</div>
            
            <div 
              ref={targetRef} 
              data-testid="target-element"
              className={`absolute bottom-4 left-4 right-4 p-8 rounded-lg shadow-lg font-black transition-all duration-1000 ${isVisible ? 'bg-emerald-500 text-white scale-100' : 'bg-slate-300 text-slate-500 scale-90'}`}
            >
              {isVisible ? 'TARGET IN VIEWPORT AND RENDERED!' : 'HIDDEN. SCROLL TO ME.'}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
