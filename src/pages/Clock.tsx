import { useState, useEffect } from 'react';

export default function Clock() {
  const [time, setTime] = useState<Date>(new Date());
  const [countdown, setCountdown] = useState(10);
  const [eventTriggered, setEventTriggered] = useState(false);

  useEffect(() => {
    // 1. Clock that updates every second
    const clockInterval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // 2. Countdown that triggers after 10 ticks
    const countInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          setEventTriggered(true);
          clearInterval(countInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(countInterval);
    };
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="clock-title">Mocking Time & Clock</h2>
        <p className="text-slate-600 mb-8">Test <code>cy.clock()</code> and <code>cy.tick()</code>. Don't literally wait 10 seconds in your tests; mock the time and advance it instantly!</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-indigo-50 p-6 rounded-lg text-center border border-indigo-200">
            <h3 className="font-bold text-indigo-900 mb-2">Absolute Time</h3>
            <p className="text-sm text-indigo-700 mb-4">Mock the Date object so this always reads 'Jan 1, 2030'.</p>
            <div className="text-2xl font-mono bg-white p-3 rounded shadow-inner text-indigo-900" data-testid="current-time">
              {time.toLocaleTimeString()}
            </div>
            <div className="text-xs text-indigo-600 mt-2 font-mono" data-testid="current-date">
               {time.toDateString()}
            </div>
          </div>

          <div className="bg-emerald-50 p-6 rounded-lg text-center border border-emerald-200">
            <h3 className="font-bold text-emerald-900 mb-2">10-Second Event</h3>
            <p className="text-sm text-emerald-700 mb-4">Advance the tick interval instantly instead of sleeping.</p>
            
            {!eventTriggered ? (
              <div className="text-3xl font-black bg-white w-16 h-16 mx-auto flex justify-center items-center rounded-full shadow-sm text-emerald-600" data-testid="countdown-timer">
                {countdown}
              </div>
            ) : (
              <div className="text-xl font-bold bg-emerald-600 text-white p-4 rounded-lg shadow-sm" data-testid="time-event-success">
                EVENT TRIGGERED!
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
