import { useState } from 'react';

export default function Wizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ firstName: '', email: '', plan: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const submit = () => {
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="wizard-title">Multi-Step Wizard</h2>
        <p className="text-slate-600 mb-8">Test multi-stage forms where state is preserved, but elements are mounted/unmounted from the DOM.</p>

        {isSubmitted ? (
          <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-lg text-center" data-testid="wizard-success">
            <h3 className="text-xl font-bold text-emerald-800 mb-2">Registration Complete!</h3>
            <p className="text-emerald-700">Thank you, {formData.firstName}. You selected the {formData.plan} plan.</p>
            <div className="mt-6 text-sm text-emerald-600 font-mono text-left bg-emerald-100 p-4 rounded inline-block" data-testid="submitted-data">
              {JSON.stringify(formData, null, 2)}
            </div>
            <button onClick={() => { setStep(1); setIsSubmitted(false); setFormData({ firstName: '', email: '', plan: '' })}} className="block mt-6 mx-auto text-emerald-600 hover:underline">Restart</button>
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
            
            {/* Step Indicators */}
            <div className="flex gap-4 mb-8 border-b border-slate-300 pb-4">
              {[1, 2, 3].map(s => (
                <div key={s} className={`flex-1 text-center text-sm font-bold pb-2 border-b-4 ${step === s ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400'}`} data-testid={`step-indicator-${s}`}>
                  Step {s}
                </div>
              ))}
            </div>

            {/* Step 1: Profile */}
            {step === 1 && (
              <div data-testid="wizard-step-1" className="space-y-4 animate-in fade-in">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">First Name</label>
                  <input type="text" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} data-testid="wizard-firstname" className="w-full border py-2 px-3 rounded" />
                </div>
                <button onClick={nextStep} disabled={!formData.firstName} data-testid="wizard-next-btn" className="px-6 py-2 bg-indigo-600 text-white rounded disabled:opacity-50">Next</button>
              </div>
            )}

            {/* Step 2: Contact */}
            {step === 2 && (
              <div data-testid="wizard-step-2" className="space-y-4 animate-in fade-in">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
                  <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} data-testid="wizard-email" className="w-full border py-2 px-3 rounded" />
                </div>
                <div className="flex gap-4">
                  <button onClick={prevStep} data-testid="wizard-prev-btn" className="px-6 py-2 bg-slate-300 text-slate-800 rounded">Back</button>
                  <button onClick={nextStep} disabled={!formData.email} data-testid="wizard-next-btn" className="px-6 py-2 bg-indigo-600 text-white rounded disabled:opacity-50">Next</button>
                </div>
              </div>
            )}

            {/* Step 3: Plan */}
            {step === 3 && (
              <div data-testid="wizard-step-3" className="space-y-4 animate-in fade-in">
                <label className="block text-sm font-bold text-slate-700 mb-1">Select Plan</label>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div 
                    onClick={() => setFormData({...formData, plan: 'Basic'})}
                    data-testid="plan-basic"
                    className={`p-4 border rounded cursor-pointer ${formData.plan === 'Basic' ? 'border-indigo-600 bg-indigo-50' : 'border-slate-300 bg-white'}`}
                  >
                    Basic Plan ($10)
                  </div>
                  <div 
                    onClick={() => setFormData({...formData, plan: 'Pro'})}
                    data-testid="plan-pro"
                    className={`p-4 border rounded cursor-pointer ${formData.plan === 'Pro' ? 'border-indigo-600 bg-indigo-50' : 'border-slate-300 bg-white'}`}
                  >
                    Pro Plan ($30)
                  </div>
                </div>
                <div className="flex gap-4">
                  <button onClick={prevStep} data-testid="wizard-prev-btn" className="px-6 py-2 bg-slate-300 text-slate-800 rounded">Back</button>
                  <button onClick={submit} disabled={!formData.plan} data-testid="wizard-submit-btn" className="px-6 py-2 bg-emerald-600 text-white rounded disabled:opacity-50">Submit Final</button>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
