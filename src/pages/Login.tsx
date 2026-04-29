import { useState } from 'react';
import { AlertCircle, CheckCircle2, Github, Twitter } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [captcha, setCaptcha] = useState(false);
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captcha) {
      setStatus('error');
      setErrorMessage('Please complete the CAPTCHA verification.');
      return;
    }
    
    setStatus('loading');
    
    // Simulate network delay
    setTimeout(() => {
      if (email === 'admin@qa.com' && password === 'admin123') {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage('Invalid credentials. Please try again.');
      }
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto mt-16">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900" data-testid="login-title">Welcome Back</h2>
          <p className="text-slate-500 mt-2 text-sm">Please sign in to your QA Dashboard</p>
        </div>
        
        {status === 'error' && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-3 border border-red-200" data-testid="error-message">
            <AlertCircle size={20} className="shrink-0" />
            <p className="text-sm font-medium">{errorMessage}</p>
          </div>
        )}

        {status === 'success' && (
          <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 rounded-lg flex items-center gap-3 border border-emerald-200" data-testid="success-message">
            <CheckCircle2 size={20} className="shrink-0" />
            <p className="text-sm font-medium">Login successful! Valid credentials used.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" data-testid="login-form">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">Email Address <span className="text-rose-500">*</span></label>
            <input
              id="email"
              type="email"
              data-testid="email-input"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200"
              placeholder="admin@qa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={status === 'loading'}
            />
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-1">
               <label className="block text-sm font-medium text-slate-700" htmlFor="password">Password <span className="text-rose-500">*</span></label>
               <a href="#" className="text-xs text-indigo-600 font-semibold hover:underline" data-testid="forgot-password">Forgot Password?</a>
            </div>
            <input
              id="password"
              type="password"
              data-testid="password-input"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={status === 'loading'}
            />
          </div>

          <div className="flex items-center gap-2 mt-2">
            <input 
              type="checkbox" 
              id="remember" 
              checked={remember} 
              onChange={(e) => setRemember(e.target.checked)} 
              data-testid="remember-me"
              className="rounded text-indigo-600 w-4 h-4 cursor-pointer"
            />
            <label htmlFor="remember" className="text-sm text-slate-600 cursor-pointer">Remember me for 30 days</label>
          </div>
          
          {/* Mock Captcha Box */}
          <div className="p-4 border border-slate-200 bg-slate-50 rounded-lg flex items-center gap-4">
             <input 
               type="checkbox" 
               checked={captcha} 
               onChange={(e) => setCaptcha(e.target.checked)} 
               data-testid="captcha-checkbox"
               className="w-6 h-6 outline-none cursor-pointer"
               required
             />
             <span className="text-sm font-medium text-slate-700">I am not a robot</span>
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/RecaptchaLogo.svg/1024px-RecaptchaLogo.svg.png" alt="captcha" className="h-6 ml-auto opacity-50" />
          </div>

          <button
            type="submit"
            data-testid="submit-btn"
            disabled={status === 'loading'}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors duration-200 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center h-[50px] mt-6"
          >
            {status === 'loading' ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" data-testid="loading-spinner"></div>
            ) : (
              'Sign In to Dashboard'
            )}
          </button>
        </form>

        <div className="mt-8 flex items-center gap-4 before:h-px before:flex-1 before:bg-slate-200 after:h-px after:flex-1 after:bg-slate-200">
           <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Or continue with</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
           <button data-testid="sso-github" className="flex justify-center items-center gap-2 py-2.5 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition w-full">
             <Github size={18} /> GitHub
           </button>
           <button data-testid="sso-twitter" className="flex justify-center items-center gap-2 py-2.5 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition w-full">
             <Twitter size={18} className="text-sky-500" /> Twitter
           </button>
        </div>
        
        <div className="mt-8 text-center text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
          Hint: Check Captcha & use <code className="bg-white px-1.5 py-0.5 rounded text-indigo-600 font-bold border border-slate-200">admin@qa.com</code> / <code className="bg-white px-1.5 py-0.5 rounded text-indigo-600 font-bold border border-slate-200">admin123</code>
        </div>
      </div>
    </div>
  );
}
