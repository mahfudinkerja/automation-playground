import { useState } from 'react';

export default function Geolocation() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const requestLocation = () => {
    setLoading(true);
    setError(null);
    
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLoading(false);
      },
      (err) => {
        setError(`Error (${err.code}): ${err.message}`);
        setLoading(false);
      },
      { timeout: 5000, maximumAge: 0 }
    );
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="location-title">Geolocation API</h2>
        <p className="text-slate-600 mb-8">Test mocking browser-level permissions and HTML5 Geolocation API responses.</p>
        
        <div className="flex flex-col items-center justify-center p-8 bg-slate-50 border border-slate-200 rounded-lg">
          <button 
            onClick={requestLocation}
            disabled={loading}
            data-testid="get-location-btn"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg shadow-sm transition-colors mb-6 flex items-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            )}
            {loading ? 'Locating...' : 'Get My Location'}
          </button>

          <div className="w-full">
            {error && (
              <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg text-center" data-testid="location-error">
                {error}
              </div>
            )}

            {location && !error && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg divide-y divide-emerald-100" data-testid="location-result">
                <div className="flex justify-between py-2">
                  <span className="text-emerald-700 font-medium">Latitude</span>
                  <span className="text-emerald-900 font-mono" data-testid="lat-value">{location.lat.toFixed(6)}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-emerald-700 font-medium">Longitude</span>
                  <span className="text-emerald-900 font-mono" data-testid="lng-value">{location.lng.toFixed(6)}</span>
                </div>
              </div>
            )}
            
            {!location && !error && !loading && (
              <div className="text-slate-400 text-center text-sm" data-testid="location-empty">
                Location data will appear here. The browser will prompt for permission.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
