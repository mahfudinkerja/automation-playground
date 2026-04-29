import { useState } from 'react';

export default function Captcha() {
  const [sliderVal, setSliderVal] = useState(0);
  const [isChecked, setIsChecked] = useState(false);
  const [mathAns, setMathAns] = useState('');
  
  const isMathCorrect = parseInt(mathAns) === 15;
  const isCaptchaValid = isChecked && sliderVal === 100 && isMathCorrect;

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="captcha-title">Multi-Layer CAPTCHA</h2>
        <p className="text-slate-600 mb-8">Test puzzle widget interactions. Solve a checkbox, a strict math problem, and slide a piece exactly to 100 to unlock the submit button.</p>

        <div className="bg-slate-50 border border-slate-300 rounded-lg p-6 space-y-6">
          
          <div className="flex items-center gap-4 bg-white p-4 border rounded shadow-sm">
            <input 
              type="checkbox" 
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              data-testid="bot-checkbox"
              className="w-6 h-6 rounded"
            />
            <label className="font-bold text-slate-700">I am fully aware I am a robot.</label>
          </div>

          <div className="flex items-center gap-4 bg-white p-4 border rounded shadow-sm">
            <label className="font-bold text-slate-700 whitespace-nowrap">7 + 8 =</label>
            <input 
              type="text" 
              value={mathAns}
              onChange={(e) => setMathAns(e.target.value)}
              data-testid="math-input"
              className="w-16 border px-2 py-1 rounded outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="bg-white p-4 border rounded shadow-sm">
            <label className="block font-bold text-slate-700 mb-2">Slide exactly to 100%</label>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="0" max="100" 
                value={sliderVal}
                onChange={(e) => setSliderVal(parseInt(e.target.value))}
                data-testid="captcha-slider"
                className="flex-1"
              />
              <span className="font-mono font-bold text-slate-500 w-12">{sliderVal}%</span>
            </div>
          </div>
          
          <button 
            disabled={!isCaptchaValid}
            data-testid="captcha-submit"
            className="w-full py-4 text-white font-black bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {isCaptchaValid ? 'VERIFICATION PASSED' : 'VERIFICATION REQUIRED'}
          </button>

        </div>
      </div>
    </div>
  );
}
