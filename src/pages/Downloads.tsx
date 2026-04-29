import { useState } from 'react';

export default function Downloads() {
  const [downloadCount, setDownloadCount] = useState(0);

  const handleDownload = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    
    // Simulate blob download
    const data = "Date,User,Status\n2023-10-01,Admin,Active\n2023-10-02,Guest,Inactive";
    const blob = new Blob([data], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `report_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    setDownloadCount(prev => prev + 1);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="downloads-title">File Downloads</h2>
        <p className="text-slate-600 mb-8">Test your automation script's ability to intercept browser downloads and read the downloaded file.</p>
        
        <div className="p-8 bg-slate-50 border border-slate-200 rounded-lg flex flex-col items-center justify-center text-center space-y-6">
          <svg className="w-16 h-16 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          
          <div>
            <h3 className="font-bold text-slate-800 mb-2">Export Data Report</h3>
            <p className="text-sm text-slate-500 max-w-sm">Generates a CSV file via Blob URL. Test tools must bypass the native OS dialog and route the file to a known directory.</p>
          </div>

          <button 
            onClick={handleDownload}
            data-testid="download-csv-btn"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download CSV Report
          </button>
          
          {downloadCount > 0 && (
            <div className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded" data-testid="download-status">
              Download triggered {downloadCount} time(s)!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
