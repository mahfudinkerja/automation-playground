import { useEffect, useRef } from 'react';

export default function ShadowDOMAndIframe() {
  const shadowHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shadowHostRef.current && !shadowHostRef.current.shadowRoot) {
      const shadowRoot = shadowHostRef.current.attachShadow({ mode: 'open' });
      
      const wrapper = document.createElement('div');
      wrapper.setAttribute('class', 'shadow-wrapper');
      
      const style = document.createElement('style');
      style.textContent = `
        .shadow-wrapper {
          padding: 24px;
          background-color: #f1f5f9;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          font-family: system-ui, -apple-system, sans-serif;
        }
        h3 { margin-top: 0; color: #1e293b; font-size: 1.125rem; }
        p { color: #475569; margin-bottom: 16px; font-size: 0.875rem; }
        button {
          background-color: #0f172a;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
          transition: background-color 0.2s;
        }
        button:hover { background-color: #334155; }
        #shadow-msg { margin-top: 12px; font-weight: 500; color: #10b981; display: none; }
      `;

      const title = document.createElement('h3');
      title.textContent = 'Inside Shadow DOM';
      
      const desc = document.createElement('p');
      desc.textContent = 'This content is effectively isolated from the main document. Standard query selectors cannot reach elements inside this root.';
      
      const btn = document.createElement('button');
      btn.textContent = 'Click Shadow Button';
      btn.setAttribute('data-testid', 'shadow-btn'); // Note: Test frameworks usually need special commands to pierce shadow root
      
      const msg = document.createElement('div');
      msg.id = 'shadow-msg';
      msg.setAttribute('data-testid', 'shadow-msg');
      msg.textContent = 'Action successfully executed inside Shadow DOM!';

      btn.addEventListener('click', () => {
        msg.style.display = 'block';
      });

      wrapper.appendChild(title);
      wrapper.appendChild(desc);
      wrapper.appendChild(btn);
      wrapper.appendChild(msg);
      
      shadowRoot.appendChild(style);
      shadowRoot.appendChild(wrapper);
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Shadow DOM Section */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="shadow-title">Shadow DOM Piercing</h2>
        <p className="text-slate-600 mb-6">Test the configuration required to interact with custom Web Components using Shadow Roots.</p>
        
        <div data-testid="shadow-host-container">
          {/* This div hosts the shadow root */}
          <div ref={shadowHostRef} id="shadow-host" data-testid="shadow-host"></div>
        </div>
      </div>

      {/* Embedded Iframe Section */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="iframe-title">Iframe Integration</h2>
        <p className="text-slate-600 mb-6">Simulate context switching by interacting with an embedded Wikipedia page below.</p>
        
        <div className="border border-slate-300 rounded-lg overflow-hidden bg-slate-50 relative h-[400px]">
          <iframe 
            src="https://example.com" 
            title="Embedded Example Frame"
            className="w-full h-full border-none"
            data-testid="content-iframe"
          />
          {/* Cover div just in case it doesn't load immediately */}
          <div className="absolute top-2 right-2 px-3 py-1 bg-slate-900/80 text-white text-xs rounded-md shadow backdrop-blur-sm pointer-events-none">
            Cross-Origin Iframe 
          </div>
        </div>
      </div>
    </div>
  );
}
