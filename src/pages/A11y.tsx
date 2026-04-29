export default function A11y() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="a11y-title">Accessibility (a11y) Violations</h2>
        <p className="text-slate-600 mb-8">This page intentionally violates multiple accessibility standards. Use tools like <code>cypress-axe</code> to assert that tests catch these violations (contrast, ARIA, semantic tags).</p>

        <div className="space-y-6 bg-red-50 p-6 border border-red-200">
          
          {/* Violation 1: Bad contrast */}
          <div style={{ color: '#ffaaaa', backgroundColor: '#ffffff' }} className="p-2 text-sm" data-testid="bad-contrast">
            This text has terrible contrast.
          </div>

          {/* Violation 2: Missing alt text on image */}
          <div>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img src="https://via.placeholder.com/150" data-testid="missing-alt-img" />
          </div>

          {/* Violation 3: Button missing recognizable semantic or aria label */}
          <div>
            <div 
              role="button" 
              className="w-32 py-2 bg-indigo-600 text-white text-center cursor-pointer"
              data-testid="bad-button"
            >
              {/* Intentional empty label for screen readers */}
            </div>
            <p className="text-[10px] mt-1 text-slate-500">Above is a div acting as a button with no text or aria-label.</p>
          </div>

          {/* Violation 4: Form input missing id/labels entirely */}
          <div>
            <form>
              <input type="text" className="border border-slate-300 p-2" placeholder="Search..." data-testid="orphan-input" />
            </form>
          </div>

          {/* Violation 5: Heading order skipped */}
          <div>
            <h5 className="font-bold text-slate-800" data-testid="skipped-heading">H5 Skipping H3 and H4</h5>
          </div>

        </div>
      </div>
    </div>
  );
}
