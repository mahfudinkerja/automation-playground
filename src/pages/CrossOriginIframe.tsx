export default function CrossOriginIframe() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="cross-origin-title">Cross-Origin Iframes</h2>
        <p className="text-slate-600 mb-8">Test piercing cross-origin boundaries. We are loading Wikipedia. Automation must bypass standard DOM isolation using <code>frameLocator()</code> or specific security flag bypasses.</p>

        <div className="bg-slate-900 p-2 rounded-xl relative h-[600px] overflow-hidden" data-testid="iframe-wrapper">
          <iframe 
            src="https://en.wikipedia.org/wiki/Software_testing" 
            title="external-frame"
            className="w-full h-full bg-white rounded-lg border-none"
            data-testid="cross-origin-iframe"
          />
        </div>
      </div>
    </div>
  );
}
