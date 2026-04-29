import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Timeout() {
  const [timeLeft, setTimeLeft] = useState(Math.floor(Math.random() * (7 - 2 + 1)) + 2);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (window.location.pathname === '/timeout') {
            navigate('/login'); // Force unauthenticated kick ONLY if viewed directly
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="timeout-title">Session Expiring randomly</h2>
        <p className="text-slate-600 mb-8">Test race conditions. Your bot has between 2 to 7 seconds randomly to assert this page's content before being unexpectedly navigated away to the login page!</p>

        <div className="bg-rose-50 border border-rose-200 text-center p-10 rounded-lg">
          <div className="text-sm font-bold text-rose-500 uppercase tracking-widest mb-2">Automated Kick in</div>
          <div className="text-6xl font-black text-rose-600 mb-6" data-testid="countdown-timer">{timeLeft}s</div>
          <p className="text-rose-800 font-semibold" data-testid="auth-secret">SECRET_DATA_KEY_2049</p>
        </div>
      </div>
    </div>
  );
}
