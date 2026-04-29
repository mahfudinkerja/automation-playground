import { useState } from 'react';

export default function Broken() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="broken-title">Broken Links & Resources</h2>
        <p className="text-slate-600 mb-8">Test your crawler or automation script's ability to detect dead links (404) and broken assets.</p>

        <div className="space-y-8">
          
          {/* Broken Image */}
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-lg">
            <h3 className="font-semibold text-rose-800 mb-2">Broken Image Asset</h3>
            <div className="flex gap-4 items-center">
              <div className="p-2 border-2 border-dashed border-rose-300 bg-white inline-block">
                {/* eslint-disable-next-line jsx-a11y/alt-text */}
                <img 
                  src="https://example.com/this-image-does-not-exist.jpg" 
                  width="100" 
                  height="100" 
                  data-testid="broken-image"
                  onError={() => setImageError(true)}
                  style={{ display: imageError ? 'none' : 'block' }}
                />
                {imageError && (
                   <div className="w-[100px] h-[100px] flex items-center justify-center text-xs text-rose-400 text-center px-2">
                     Image failed to load
                   </div>
                )}
              </div>
              <p className="text-sm text-rose-700">Automation should verify the `naturalWidth` property or HTTP status of the `img` src.</p>
            </div>
          </div>

          {/* Broken Links */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-4">
            <h3 className="font-semibold text-slate-800">Dead Links</h3>
            
            <div>
              <a 
                href="/non-existent-page-404" 
                data-testid="local-dead-link"
                className="text-indigo-600 hover:text-indigo-800 underline font-medium"
              >
                Local 404 Route
              </a>
              <p className="text-xs text-slate-500 mt-1">Links to a route that doesn't exist in React Router.</p>
            </div>

            <div>
              <a 
                href="https://httpstat.us/500" 
                target="_blank"
                rel="noreferrer"
                data-testid="external-500-link"
                className="text-indigo-600 hover:text-indigo-800 underline font-medium"
              >
                External 500 Server Error
              </a>
              <p className="text-xs text-slate-500 mt-1">Links to an external site that guarantees a 500 status code.</p>
            </div>
            
            <div>
              <a 
                href="javascript:void(0)" 
                onClick={(e) => {
                  e.preventDefault();
                  // Simulate an unhandled exception
                  throw new Error('This is an unhandled application error from a bad link!');
                }}
                data-testid="error-throwing-link"
                className="text-rose-600 hover:text-rose-800 underline font-medium"
              >
                Link that throws JS Error
              </a>
              <p className="text-xs text-slate-500 mt-1">Fails the app silently by throwing an unhandled exception in the console.</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
