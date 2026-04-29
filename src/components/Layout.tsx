import { Suspense, useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useTestStatus } from '../contexts/TestStatusContext';
import { CheckCircle2, Circle, AlertCircle, Moon, Sun } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  const { statusMap, toggleStatus } = useTestStatus();
  const [darkMode, setDarkMode] = useState(false);
  
  const currentPath = location.pathname;
  const isTested = statusMap[currentPath];
  const isHome = currentPath === '/';

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      document.documentElement.style.backgroundColor = '#0f172a';
    } else {
      document.body.classList.remove('dark');
      document.documentElement.style.backgroundColor = '#f8fafc';
    }
  }, [darkMode]);

  return (
    <div className={`flex h-screen bg-slate-50 text-slate-900 font-sans relative overflow-hidden transition-colors duration-300 ${darkMode ? '!bg-slate-900 !text-slate-100' : ''}`}>
      <Sidebar />
      <main className="flex-1 overflow-auto relative flex flex-col">
        {/* Top Navbar Header */}
        <header className={`px-8 py-4 flex justify-between items-center shrink-0 border-b ${darkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-white'}`}>
           <div className="flex items-center gap-3">
             <AlertCircle className={darkMode ? 'text-indigo-400' : 'text-indigo-600'} />
             <span className="font-semibold">Current Scenario Objective:</span>
             <span className="text-sm px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full font-medium" data-testid="scenario-objective">
               {isHome ? 'Welcome! Pick a scenario on the left.' : 'Automate the interactions on this page to pass the assertions.'}
             </span>
           </div>
           <button 
             onClick={() => setDarkMode(!darkMode)}
             data-testid="theme-toggle"
             className={`p-2 rounded-full transition-colors ${darkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
           >
             {darkMode ? <Sun size={20} /> : <Moon size={20} />}
           </button>
        </header>

        {/* Content Area */}
        <div className="p-8 flex-1 overflow-auto relative">
          <Suspense fallback={
            <div className="flex items-center justify-center h-full w-full">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
            </div>
          }>
            <Outlet />
          </Suspense>
          
          {!isHome && (
            <div className="fixed bottom-8 right-8 z-[100]">
              <button
                onClick={() => toggleStatus(currentPath)}
                data-testid="toggle-test-status"
                className={`flex items-center gap-2 px-4 py-3 rounded-full shadow-lg font-bold text-sm transition-all hover:scale-105 active:scale-95 ${
                  isTested 
                    ? 'bg-emerald-500 text-white shadow-emerald-500/20 hover:bg-emerald-600 border-none' 
                    : darkMode 
                      ? 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 hover:text-white' 
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                {isTested ? (
                  <>
                    <CheckCircle2 size={18} />
                    Tested & Passed
                  </>
                ) : (
                  <>
                    <Circle size={18} className="opacity-50" />
                    Mark as Tested
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
