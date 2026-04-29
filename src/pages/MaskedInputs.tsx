import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function MaskedInputs() {
  // Password state
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);

  // Forced masks
  const [ssn, setSsn] = useState('');
  const [mac, setMac] = useState('');
  const [license, setLicense] = useState('');

  const formatSSN = (val: string) => {
    let v = val.replace(/\D/g, '').substring(0, 9);
    if (v.length > 5) v = v.replace(/^(\d{3})(\d{2})(\d{1,4})/, '$1-$2-$3');
    else if (v.length > 3) v = v.replace(/^(\d{3})(\d{1,2})/, '$1-$2');
    return v;
  };

  const formatMAC = (val: string) => {
    let v = val.replace(/[^a-fA-F0-9]/gi, '').toUpperCase().substring(0, 12);
    let parts = [];
    for (let i=0; i<v.length; i+=2) {
      parts.push(v.substring(i, i+2));
    }
    return parts.join(':');
  };

  const formatLicense = (val: string) => {
    let v = val.replace(/[^A-Z0-9]/gi, '').toUpperCase().substring(0, 16);
    let parts = [];
    for (let i=0; i<v.length; i+=4) {
      parts.push(v.substring(i, i+4));
    }
    return parts.join('-');
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="masked-title">Masked & Formatted Inputs</h2>
        <p className="text-slate-600 mb-8">Test input interactions on components that aggressively mutate keypresses, restructure texts, or hide values within DOM properties.</p>

        <div className="space-y-8">
          
          {/* Section: Passwords */}
          <div className="space-y-4 p-5 bg-slate-50 border border-slate-200 rounded-lg">
             <h3 className="font-bold text-slate-700 border-b pb-2">Password Visibility Toggle</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-semibold text-slate-700 mb-1">New Password</label>
                 <div className="relative">
                   <input type={show1 ? "text" : "password"} value={val1} onChange={(e) => setVal1(e.target.value)} data-testid="password-input" className="w-full px-4 py-2 border border-slate-300 rounded font-mono focus:ring-2 focus:ring-indigo-500 outline-none pr-10" placeholder="••••••••" />
                   <button onClick={() => setShow1(!show1)} data-testid="toggle-pwd-1" className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600">{show1 ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                 </div>
               </div>

               <div>
                 <label className="block text-sm font-semibold text-slate-700 mb-1">Confirm Password</label>
                 <div className="relative">
                   <input type={show2 ? "text" : "password"} value={val2} onChange={(e) => setVal2(e.target.value)} data-testid="password-confirm" className="w-full px-4 py-2 border border-slate-300 rounded font-mono focus:ring-2 focus:ring-indigo-500 outline-none pr-10" placeholder="••••••••" />
                   <button onClick={() => setShow2(!show2)} data-testid="toggle-pwd-2" className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600">{show2 ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                 </div>
               </div>
             </div>
             <div className={`text-sm font-bold p-3 rounded ${val1 && val1 === val2 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`} data-testid="match-status">
               {val1 && val1 === val2 ? 'Passwords Match!' : 'Waiting for matching passwords...'}
             </div>
          </div>

          {/* Section: Hard Masks */}
          <div className="space-y-4 p-5 bg-indigo-50 border border-indigo-100 rounded-lg">
             <h3 className="font-bold text-indigo-900 border-b border-indigo-200 pb-2">Aggressive Regex Masks</h3>
             
             <div>
               <label className="block text-sm font-semibold text-indigo-900 mb-1">Social Security Number</label>
               <input 
                 type="text" 
                 value={ssn} 
                 onChange={(e) => setSsn(formatSSN(e.target.value))} 
                 data-testid="ssn-input" 
                 placeholder="000-00-0000"
                 className="w-full px-4 py-2 border border-indigo-200 rounded font-mono tracking-widest text-indigo-900 focus:ring-2 focus:ring-indigo-500 outline-none" 
               />
             </div>

             <div>
               <label className="block text-sm font-semibold text-indigo-900 mb-1">MAC Address (Hex Only)</label>
               <input 
                 type="text" 
                 value={mac} 
                 onChange={(e) => setMac(formatMAC(e.target.value))} 
                 data-testid="mac-input" 
                 placeholder="00:00:00:00:00:00"
                 className="w-full px-4 py-2 border border-indigo-200 rounded font-mono tracking-widest text-indigo-900 focus:ring-2 focus:ring-indigo-500 outline-none" 
               />
             </div>

             <div>
               <label className="block text-sm font-semibold text-indigo-900 mb-1">Software License Key</label>
               <input 
                 type="text" 
                 value={license} 
                 onChange={(e) => setLicense(formatLicense(e.target.value))} 
                 data-testid="license-input" 
                 placeholder="XXXX-XXXX-XXXX-XXXX"
                 className="w-full px-4 py-2 border border-indigo-200 rounded font-mono tracking-widest text-indigo-900 focus:ring-2 focus:ring-indigo-500 outline-none uppercase" 
               />
             </div>

          </div>

        </div>

      </div>
    </div>
  );
}
