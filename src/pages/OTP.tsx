import { useState, useRef } from 'react';
import type { KeyboardEvent, ClipboardEvent } from 'react';

export default function OTP() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [status, setStatus] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, val: string) => {
    if (isNaN(Number(val))) return;

    const newOtp = [...otp];
    newOtp[index] = val.substring(val.length - 1);
    setOtp(newOtp);

    if (val && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).split('');
    if (pastedData.some(char => isNaN(Number(char)))) return;

    const newOtp = [...otp];
    pastedData.forEach((char, i) => {
      newOtp[i] = char;
    });
    setOtp(newOtp);
    
    const focusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const verify = () => {
    const code = otp.join('');
    if (code === '654321') {
      setStatus('SUCCESS');
    } else {
      setStatus('FAILED');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="otp-title">OTP / 2FA Code</h2>
        <p className="text-slate-600 mb-8">Typing full strings will fail here. Automation must type 1 character per input, handle auto-focus, or utilize clipboard pasting logic.</p>

        <div className="flex flex-col items-center bg-slate-50 p-8 rounded-lg border border-slate-200">
          <div className="mb-6 text-center">
            <h3 className="font-bold text-slate-800">Enter Verification Code</h3>
            <p className="text-xs text-slate-500 mt-1">Hint: The valid code is 654321</p>
          </div>

          <div className="flex gap-3 mb-8" onPaste={handlePaste} data-testid="otp-container">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={el => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                data-testid={`otp-input-${i}`}
                className="w-12 h-14 text-center text-xl font-bold text-slate-800 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              />
            ))}
          </div>

          <button 
            onClick={verify}
            disabled={otp.some(v => v === '')}
            data-testid="verify-btn"
            className="w-full max-w-[300px] py-3 bg-slate-800 text-white font-bold rounded-lg hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Verify Code
          </button>

          {status && (
            <div 
              data-testid="verification-status" 
              className={`mt-6 px-4 py-2 font-bold text-sm tracking-wide rounded ${status === 'SUCCESS' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}
            >
              {status}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
