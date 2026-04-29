import { useState } from 'react';

interface UserData {
  id: number;
  name: string;
  email: string;
  website: string;
}

export default function Network() {
  const [data, setData] = useState<UserData[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSuccess = async () => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const resp = await fetch('https://jsonplaceholder.typicode.com/users?_limit=3');
      if (!resp.ok) throw new Error('Response not OK');
      const json = await resp.json();
      setData(json);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchFailing = async () => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const resp = await fetch('https://jsonplaceholder.typicode.com/invalid-endpoint-404');
      if (!resp.ok) throw new Error('404 Not Found (Expected Failure)');
      const json = await resp.json();
      setData(json);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="network-title">Network Intercepts</h2>
        <p className="text-slate-600 mb-8">Test network stubbing (`cy.intercept`, `page.route`). Override these requests in your tests to force specific payloads or emulate server crashes.</p>
        
        <div className="flex gap-4 mb-8">
          <button 
            onClick={fetchSuccess}
            disabled={loading}
            data-testid="fetch-success-btn"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg shadow-sm"
          >
            Fetch Valid Data
          </button>
          
          <button 
            onClick={fetchFailing}
            disabled={loading}
            data-testid="fetch-fail-btn"
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white rounded-lg shadow-sm"
          >
            Fetch 404 Endpoint
          </button>
        </div>

        <div className="min-h-[200px] border border-slate-200 bg-slate-50 rounded-lg p-6 relative">
          {loading && (
             <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-10 rounded-lg">
                <span className="text-indigo-600 font-medium animate-pulse" data-testid="network-loading">Loading request...</span>
             </div>
          )}

          {error && (
            <div className="p-4 bg-red-100 text-red-800 border border-red-200 rounded-lg" data-testid="network-error">
              <strong>Error Caught:</strong> {error}
            </div>
          )}

          {data && (
            <div className="space-y-4" data-testid="network-data">
              {data.map(user => (
                <div key={user.id} className="p-4 bg-white border border-slate-200 rounded shadow-sm" data-testid={`user-card-${user.id}`}>
                  <h4 className="font-bold text-slate-800" data-testid="user-name">{user.name}</h4>
                  <div className="text-sm text-slate-500 mt-1">
                    <span data-testid="user-email">{user.email}</span> &bull; <span data-testid="user-website">{user.website}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!data && !error && !loading && (
            <div className="text-center text-slate-400 mt-10">Data will appear here.</div>
          )}
        </div>
      </div>
    </div>
  );
}
