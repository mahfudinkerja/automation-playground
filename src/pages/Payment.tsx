import { useState } from 'react';

export default function Payment() {
  const [name, setName] = useState('');
  const [ccNumber, setCcNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('US');
  const [saveCard, setSaveCard] = useState(false);
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  
  const formatCC = (val: string) => {
    const v = val.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || ''
    const parts = []

    for (let i=0, len=match.length; i<len; i+=4) {
      parts.push(match.substring(i, i+4))
    }
    return parts.length ? parts.join(' ') : v;
  }

  const formatExpiry = (val: string) => {
    const v = val.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  }

  const isFormValid = name.length > 2 && ccNumber.length === 19 && expiry.length === 5 && cvc.length >= 3 && zip.length >= 4;

  const handleApplyPromo = () => {
    if (promo === 'QA2026') {
      setPromoApplied(true);
    } else {
      alert('Invalid promo code');
    }
  }

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="payment-title">Checkout & Payment</h2>
        <p className="text-slate-600 mb-8">Test heavily formatted inputs, complex state validation, and auxiliary promo codes.</p>

        <div className="space-y-6 bg-slate-50 p-6 border border-slate-200 rounded-lg">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Cardholder Name <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="JANE DOE"
              data-testid="cardholder-name"
              className="w-full border border-slate-300 px-4 py-3 rounded-lg font-mono text-lg uppercase"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Credit Card Number <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              value={ccNumber}
              onChange={(e) => setCcNumber(formatCC(e.target.value))}
              placeholder="0000 0000 0000 0000"
              maxLength={19}
              data-testid="cc-input"
              className="w-full border border-slate-300 px-4 py-3 rounded-lg font-mono tracking-widest text-lg"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Expiry (MM/YY) <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={expiry}
                onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                placeholder="MM/YY"
                maxLength={5}
                data-testid="expiry-input"
                className="w-full border border-slate-300 px-4 py-3 rounded-lg font-mono text-lg text-center"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-semibold text-slate-700 mb-2">CVC <span className="text-red-500">*</span></label>
              <input 
                type="password" 
                value={cvc}
                onChange={(e) => setCvc(e.target.value.replace(/[^0-9]/g, '').substring(0, 4))}
                placeholder="123"
                data-testid="cvc-input"
                className="w-full border border-slate-300 px-4 py-3 rounded-lg text-center tracking-widest text-lg"
              />
            </div>
          </div>
          
          <div className="flex gap-4 pt-4 border-t border-slate-200">
             <div className="flex-1">
               <label className="block text-sm font-semibold text-slate-700 mb-2">Country</label>
               <select 
                 value={country} 
                 onChange={(e) => setCountry(e.target.value)}
                 data-testid="billing-country"
                 className="w-full border border-slate-300 px-4 py-3 rounded-lg bg-white"
               >
                 <option value="US">United States</option>
                 <option value="UK">United Kingdom</option>
                 <option value="CA">Canada</option>
               </select>
             </div>
             <div className="flex-1">
               <label className="block text-sm font-semibold text-slate-700 mb-2">Zip/Postal <span className="text-red-500">*</span></label>
               <input 
                 type="text" 
                 value={zip}
                 onChange={(e) => setZip(e.target.value.replace(/[^a-zA-Z0-9-]/g, '').substring(0, 10))}
                 placeholder="90210"
                 data-testid="zip-input"
                 className="w-full border border-slate-300 px-4 py-3 rounded-lg"
               />
             </div>
          </div>

          <label className="flex items-center gap-3 cursor-pointer pt-2">
            <input 
              type="checkbox" 
              checked={saveCard}
              onChange={(e) => setSaveCard(e.target.checked)}
              data-testid="save-card-checkbox"
              className="w-5 h-5 rounded text-indigo-600"
            />
            <span className="text-sm font-medium text-slate-700">Save this card securely for future purchases</span>
          </label>

          <div className="pt-4 border-t border-slate-200">
             <label className="block text-sm font-semibold text-slate-700 mb-2">Promo Code</label>
             <div className="flex gap-2">
               <input 
                 type="text" 
                 value={promo}
                 onChange={(e) => setPromo(e.target.value.toUpperCase())}
                 placeholder="Enter Code (QA2026)"
                 data-testid="promo-input"
                 disabled={promoApplied}
                 className="flex-1 border border-slate-300 px-4 py-2 rounded-lg font-mono uppercase disabled:bg-slate-100 disabled:text-slate-500"
               />
               <button 
                 onClick={handleApplyPromo}
                 disabled={promo.length < 3 || promoApplied}
                 data-testid="apply-promo-btn"
                 className="px-6 py-2 bg-slate-800 text-white font-bold rounded-lg disabled:opacity-50 hover:bg-slate-900 transition"
               >
                 {promoApplied ? 'Applied!' : 'Apply'}
               </button>
             </div>
          </div>

          <div className="pt-6">
            <div className="flex justify-between items-center mb-4 text-lg font-bold text-slate-800">
              <span>Total:</span>
              <span data-testid="total-price">{promoApplied ? '$79.00' : '$99.00'}</span>
            </div>
            
            <button 
              disabled={!isFormValid}
              data-testid="checkout-btn"
              className="w-full px-6 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Pay Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
