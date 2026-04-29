import { useState } from 'react';

export default function DatePickers() {
  const [nativeDate, setNativeDate] = useState('');
  const [nativeTime, setNativeTime] = useState('');
  const [nativeMonth, setNativeMonth] = useState('');
  const [nativeDateTime, setNativeDateTime] = useState('');
  
  const [customDate, setCustomDate] = useState<Date | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  // A very crude mock custom date picker that's hard to automate
  const today = new Date();
  
  const selectCustomDate = (dayOffset: number) => {
    const d = new Date();
    d.setDate(today.getDate() + dayOffset);
    setCustomDate(d);
    setShowPicker(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="date-title">Date & Time Pickers</h2>
        <p className="text-slate-600 mb-8">Test both standard `input type="..."` and custom DOM-based calendar widgets. Browsers render native inputs differently, making UI assertions tricky.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Section: Native Pickers */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-6">
            <div>
              <h3 className="font-bold text-slate-800 mb-2 border-b pb-2">Native Web Pickers</h3>
              <p className="text-xs text-slate-500 mb-4">Easily automated with standard typing commands.</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Select Date</label>
              <input type="date" value={nativeDate} onChange={(e) => setNativeDate(e.target.value)} data-testid="native-date" className="w-full px-4 py-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none" />
              {nativeDate && <div className="mt-1 text-xs text-indigo-600 font-bold" data-testid="val-date">Selected: {nativeDate}</div>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Select Time</label>
              <input type="time" value={nativeTime} onChange={(e) => setNativeTime(e.target.value)} data-testid="native-time" className="w-full px-4 py-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none" />
              {nativeTime && <div className="mt-1 text-xs text-indigo-600 font-bold" data-testid="val-time">Selected: {nativeTime}</div>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Select Month</label>
              <input type="month" value={nativeMonth} onChange={(e) => setNativeMonth(e.target.value)} data-testid="native-month" className="w-full px-4 py-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none" />
              {nativeMonth && <div className="mt-1 text-xs text-indigo-600 font-bold" data-testid="val-month">Selected: {nativeMonth}</div>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Select Date & Time (Local)</label>
              <input type="datetime-local" value={nativeDateTime} onChange={(e) => setNativeDateTime(e.target.value)} data-testid="native-datetime" className="w-full px-4 py-2 border border-slate-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none" />
              {nativeDateTime && <div className="mt-1 text-xs text-indigo-600 font-bold" data-testid="val-datetime">Selected: {nativeDateTime}</div>}
            </div>
          </div>

          {/* Section: Custom UI Widgets */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-6">
            <div>
              <h3 className="font-bold text-slate-800 mb-2 border-b pb-2">Custom Built Widgets</h3>
              <p className="text-xs text-slate-500 mb-4">Requires clicking through the DOM to select dates. Often breaks automation.</p>
            </div>
            
            <div className="relative">
              <label className="block text-sm font-semibold text-slate-700 mb-1">Booking Date</label>
              <div 
                onClick={() => setShowPicker(!showPicker)}
                data-testid="custom-date-trigger"
                className="w-full px-4 py-2 border border-slate-300 rounded bg-white cursor-pointer select-none flex justify-between items-center"
              >
                <span className={customDate ? 'text-slate-900' : 'text-slate-400'}>
                  {customDate ? customDate.toDateString() : 'Select a booking date...'}
                </span>
                <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>

              {showPicker && (
                <div 
                  className="absolute top-full left-0 mt-2 p-4 bg-white border border-slate-200 shadow-xl rounded-lg z-10 w-full"
                  data-testid="custom-calendar-widget"
                >
                  <div className="flex justify-between items-center mb-4">
                    <button className="p-2 hover:bg-slate-100 rounded" data-testid="month-prev"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
                    <span className="font-bold text-slate-800">{today.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
                    <button className="p-2 hover:bg-slate-100 rounded" data-testid="month-next"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></button>
                  </div>
                  
                  <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-400 mb-2">
                    <div>SU</div><div>MO</div><div>TU</div><div>WE</div><div>TH</div><div>FR</div><div>SA</div>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-sm font-medium">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={`empty-${i}`} className="p-2 text-slate-300"></div>
                    ))}
                    {Array.from({ length: 15 }).map((_, i) => {
                      const day = i + 1;
                      return (
                        <div key={day} onClick={() => selectCustomDate(day - today.getDate())} data-testid={`day-${day}`} className="p-2 hover:bg-indigo-600 hover:text-white rounded cursor-pointer text-center transition-colors">
                          {day}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
            
            {customDate && <div className="mt-2 text-sm text-indigo-600 font-bold" data-testid="custom-result">Widget Date Captured!</div>}
          </div>

        </div>
      </div>
    </div>
  );
}
