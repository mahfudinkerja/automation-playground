import { useState } from 'react';

export default function Forms() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    gender: '',
    country: '',
    dob: '',
    experienceTitle: '',
    experienceLevel: '5',
    contactMethod: [] as string[],
    subscribe: false,
    terms: false,
    framework: 'react',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      if (name === 'contactMethod') {
        setFormData(prev => ({
          ...prev,
          contactMethod: target.checked 
            ? [...prev.contactMethod, value]
            : prev.contactMethod.filter(m => m !== value)
        }));
      } else {
        setFormData(prev => ({ ...prev, [name]: target.checked }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.terms) {
      alert('You must accept the terms & conditions!');
      return;
    }
    alert('Form submitted:\n' + JSON.stringify(formData, null, 2));
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      gender: '',
      country: '',
      dob: '',
      experienceTitle: '',
      experienceLevel: '5',
      contactMethod: [],
      subscribe: false,
      terms: false,
      framework: 'react',
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-2 text-slate-800" data-testid="forms-title">Ultra Complex Web Form</h2>
        <p className="text-slate-500 mb-8 text-sm">Automate the filling of 12+ different input types systematically.</p>
        
        <form onSubmit={handleSubmit} className="space-y-8" data-testid="complex-form">
          
          {/* Section: Personal Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-700 border-b pb-2">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} data-testid="firstName" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} data-testid="lastName" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email <span className="text-rose-500">*</span></label>
                <input type="email" name="email" required value={formData.email} onChange={handleChange} data-testid="email" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} data-testid="phone" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} data-testid="dob" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                  <select name="country" value={formData.country} onChange={handleChange} data-testid="country" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                    <option value="">-- Select Country --</option>
                    <option value="us">United States</option>
                    <option value="uk">United Kingdom</option>
                    <option value="id">Indonesia</option>
                    <option value="jp">Japan</option>
                  </select>
               </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Home Address</label>
              <textarea name="address" rows={3} value={formData.address} onChange={handleChange} data-testid="address" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="123 Automation St..."></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Gender</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} data-testid="gender-male" className="text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span className="text-sm text-slate-700">Male</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} data-testid="gender-female" className="text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span className="text-sm text-slate-700">Female</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="gender" value="other" checked={formData.gender === 'other'} onChange={handleChange} data-testid="gender-other" className="text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span className="text-sm text-slate-700">Prefer not to say</span>
                </label>
              </div>
            </div>
          </div>

          {/* Section: Professional */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-lg font-semibold text-slate-700 border-b pb-2">Professional Info</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
                  <input type="text" name="experienceTitle" value={formData.experienceTitle} onChange={handleChange} data-testid="experienceTitle" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="QA Engineer" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Favorite Framework</label>
                  <select name="framework" value={formData.framework} onChange={handleChange} data-testid="framework-select" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                    <option value="react">React</option>
                    <option value="vue">Vue</option>
                    <option value="angular">Angular</option>
                    <option value="playwright">Playwright</option>
                    <option value="cypress">Cypress</option>
                  </select>
               </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Coding Experience Level (Years): <span className="font-bold text-indigo-600">{formData.experienceLevel}</span>
              </label>
              <input type="range" name="experienceLevel" min="0" max="20" value={formData.experienceLevel} onChange={handleChange} data-testid="experienceLevel" className="w-full accent-indigo-600" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Contact Method (Multiple)</label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="contactMethod" value="email" checked={formData.contactMethod.includes('email')} onChange={handleChange} data-testid="contact-email" className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span className="text-sm text-slate-700">Email</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="contactMethod" value="phone" checked={formData.contactMethod.includes('phone')} onChange={handleChange} data-testid="contact-phone" className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span className="text-sm text-slate-700">Phone</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="contactMethod" value="sms" checked={formData.contactMethod.includes('sms')} onChange={handleChange} data-testid="contact-sms" className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                  <span className="text-sm text-slate-700">SMS</span>
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-6 border-t border-slate-100 bg-slate-50 p-4 rounded-lg">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" name="subscribe" checked={formData.subscribe} onChange={handleChange} data-testid="subscribe" className="rounded text-indigo-600 focus:ring-indigo-500 h-5 w-5 mt-0.5" />
              <span className="text-sm text-slate-700 leading-snug">
                I want to subscribe to the weekly QA Automation newsletter to receive updates on flaky tests and broken DOMs.
              </span>
            </label>
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} data-testid="terms" required className="rounded text-indigo-600 focus:ring-indigo-500 h-5 w-5 mt-0.5" />
              <span className="text-sm text-slate-700 leading-snug font-medium">
                I accept the Terms and Conditions and acknowledge that this form submits mock data. <span className="text-rose-500">*</span>
              </span>
            </label>
          </div>

          <div className="pt-4 flex justify-between items-center">
            <span className="text-xs text-slate-400">* Required fields</span>
            <div className="flex gap-3">
              <button type="button" data-testid="reset-btn" onClick={handleReset} className="px-6 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium rounded-md transition-colors shadow-sm">
                Reset
              </button>
              <button type="submit" data-testid="submit-form-btn" className="px-8 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md transition-colors shadow-md">
                Submit Complex Form
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
