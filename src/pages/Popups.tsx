export default function Popups() {
  const openPopup = () => {
    window.open('/login', 'popupWindow', 'width=600,height=600,left=200,top=200');
  };

  const openNewTab = () => {
    window.open('/forms', '_blank');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="popups-title">Multi-Window & Popups</h2>
        <p className="text-slate-600 mb-8">Test your automation framework's ability to switch context between multiple browser tabs and popup windows.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg">
            <h3 className="font-semibold text-slate-800 mb-2">Popup Window</h3>
            <p className="text-sm text-slate-500 mb-4">Opens the login page in a constrained popup window.</p>
            <button 
              onClick={openPopup}
              data-testid="open-popup-btn"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg text-sm w-full"
            >
              Open Popup
            </button>
          </div>

          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg">
            <h3 className="font-semibold text-slate-800 mb-2">New Tab</h3>
            <p className="text-sm text-slate-500 mb-4">Opens the Web Forms playground in a new browser tab.</p>
            <button 
              onClick={openNewTab}
              data-testid="open-tab-btn"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg text-sm w-full"
            >
              Open New Tab
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
