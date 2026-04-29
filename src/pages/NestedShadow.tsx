import { useEffect, useRef } from 'react';

export default function NestedShadow() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Clear in case of strict mode double run
    containerRef.current.innerHTML = '';
    
    // Level 1: First Shadow Root
    const host1 = document.createElement('div');
    const shadow1 = host1.attachShadow({ mode: 'open' });
    
    const wrapper1 = document.createElement('div');
    wrapper1.style.padding = '20px';
    wrapper1.style.background = '#f1f5f9';
    wrapper1.style.border = '2px solid #cbd5e1';
    wrapper1.style.borderRadius = '8px';
    
    const text1 = document.createElement('p');
    text1.textContent = "Level 1: I am inside the first shadow boundary.";
    text1.style.color = '#334155';
    text1.style.fontFamily = 'monospace';
    text1.style.fontWeight = 'bold';
    
    // Level 2: Nested Shadow Root inside Shadow 1
    const host2 = document.createElement('div');
    host2.style.marginTop = '20px';
    const shadow2 = host2.attachShadow({ mode: 'closed' }); // closed makes it extremely hard
    
    const wrapper2 = document.createElement('div');
    wrapper2.style.padding = '20px';
    wrapper2.style.background = '#e2e8f0';
    wrapper2.style.border = '2px dashed #94a3b8';
    wrapper2.style.borderRadius = '8px';
    
    const targetBtn = document.createElement('button');
    targetBtn.textContent = 'DEEP TARGET ACQUIRED';
    targetBtn.setAttribute('data-testid', 'ultimate-shadow-btn'); // Will testing tools find this inside a closed shadow?
    targetBtn.style.background = '#4f46e5';
    targetBtn.style.color = 'white';
    targetBtn.style.padding = '10px 20px';
    targetBtn.style.border = 'none';
    targetBtn.style.borderRadius = '4px';
    targetBtn.style.cursor = 'pointer';
    targetBtn.style.fontWeight = 'bold';
    
    targetBtn.onclick = () => {
      targetBtn.style.background = '#10b981';
      targetBtn.textContent = 'MISSION ACCOMPLISHED';
    }
    
    wrapper2.appendChild(targetBtn);
    shadow2.appendChild(wrapper2);
    
    wrapper1.appendChild(text1);
    wrapper1.appendChild(host2);
    shadow1.appendChild(wrapper1);
    
    containerRef.current.appendChild(host1);
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="nested-shadow-title">Nested closed Shadow DOM</h2>
        <p className="text-slate-600 mb-8">Test piercing boundaries. standard selectors `cy.get()` will fail. Playwright handles open shadow doms natively, but a `mode: closed` nested inside an open one is a different beast.</p>

        <div ref={containerRef} className="mt-8" data-testid="shadow-host-container">
          {/* Dynamically injected dual-shadow elements go here */}
        </div>
      </div>
    </div>
  );
}
