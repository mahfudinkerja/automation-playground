import { useState, useRef } from 'react';

export default function HoverAndTooltip() {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
    }
    setIsTooltipVisible(true);
  };

  const handleMouseLeave = () => {
    hideTimeoutRef.current = setTimeout(() => {
      setIsTooltipVisible(false);
    }, 300); // 300ms delay to give mouse time to move over tooltip
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="hover-title">Hover & Tooltips</h2>
        <p className="text-slate-600 mb-8">Test mouse hover interactions (e.g. <code>.trigger('mouseover')</code> or <code>.realHover()</code>).</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Tooltip Example */}
          <div className="flex flex-col items-center justify-center p-12 bg-slate-50 border border-slate-200 rounded-lg">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">Hover Tooltip</h3>
            
            <div className="relative inline-block">
              <button
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onFocus={handleMouseEnter}
                onBlur={handleMouseLeave}
                data-testid="tooltip-trigger"
                className="px-6 py-3 bg-indigo-100 text-indigo-700 font-medium rounded-lg hover:bg-indigo-200 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Hover over me
              </button>

              {isTooltipVisible && (
                <div 
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-3 bg-slate-900 text-white text-sm rounded-lg shadow-xl animate-in fade-in zoom-in-95 duration-150 z-10"
                  data-testid="tooltip-content"
                >
                  <div className="font-semibold mb-1">Helpful Information</div>
                  <p className="text-slate-300">This tooltip stays open if you move your mouse into it, thanks to the 300ms exit delay.</p>
                  
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900"></div>
                </div>
              )}
            </div>
          </div>

          {/* Hover Menu Example */}
          <div className="flex flex-col items-center justify-center p-12 bg-slate-50 border border-slate-200 rounded-lg">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">Hover Navigation Dropdown</h3>
            
            <div 
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button 
                data-testid="dropdown-trigger"
                className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-300 shadow-sm text-slate-700 font-medium rounded-lg"
              >
                Services
                <svg className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dropdownOpen && (
                <div 
                  data-testid="dropdown-menu"
                  className="absolute top-full right-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-lg py-1 z-20 animate-in fade-in slide-in-from-top-2"
                >
                  <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors" data-testid="dropdown-item-1">Consulting</a>
                  <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors" data-testid="dropdown-item-2">Development</a>
                  <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors" data-testid="dropdown-item-3">Testing</a>
                  <div className="border-t border-slate-100 my-1"></div>
                  <a href="#" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors" data-testid="dropdown-item-4">Support</a>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
