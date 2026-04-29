export default function Home() {
  return (
    <div className="max-w-4xl mx-auto mt-8">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4" data-testid="page-title">Welcome to QA Playground</h1>
        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
          This is a dedicated environment designed specifically for Automation Testing practice. 
          Use this playground to test various UI components, handle asynchronous behavior, interact with web forms, 
          and simulate end-to-end scenarios using frameworks like Cypress, Playwright, or Selenium.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-indigo-50 border border-indigo-100">
            <h3 className="text-xl font-semibold text-indigo-900 mb-2">Stable Selectors</h3>
            <p className="text-indigo-700/80">Every interactive element in this playground contains reliable <code>data-testid</code> attributes, ensuring your tests remain stable and resilient to visual changes.</p>
          </div>
          <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-100">
            <h3 className="text-xl font-semibold text-emerald-900 mb-2">Real-world Scenarios</h3>
            <p className="text-emerald-700/80">Simulate complex DOM interactions, network latency, asynchronous elements, flaky API endpoints, and tricky standard web components.</p>
          </div>
        </div>

        <div className="mt-8 p-6 rounded-xl bg-slate-900 text-slate-100 flex items-center justify-between shadow-md">
           <div>
              <p className="text-sm font-semibold tracking-widest text-indigo-400 uppercase mb-1">Architect & Creator</p>
              <h2 className="text-2xl font-black text-white">Mahfud</h2>
              <p className="text-slate-400 mt-2 text-sm max-w-lg">Designed and built exclusively as an enterprise-grade automated testing ecosystem. This application pushes boundaries in frontend resilience and deterministic UI evaluation.</p>
           </div>
           <div className="hidden lg:flex items-center justify-center p-4 bg-slate-800 rounded-full border-4 border-slate-700 w-20 h-20 shadow-inner">
              <span className="font-black text-2xl text-slate-300">M</span>
           </div>
        </div>
      </div>
    </div>
  );
}
