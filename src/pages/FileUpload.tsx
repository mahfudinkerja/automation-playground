import { useState, useRef } from 'react';

export default function FileUpload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
      setUploadStatus('idle');
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0]);
      setUploadStatus('idle');
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;
    setUploadStatus('uploading');
    
    // Simulate upload delay
    setTimeout(() => {
      setUploadStatus('success');
    }, 2000);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="upload-title">File Upload</h2>
        <p className="text-slate-600 mb-8">Test standard input element interactions and complex drag-and-drop file upload zones.</p>

        {/* Dropzone */}
        <div 
          onClick={triggerFileInput}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          data-testid="drop-zone"
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
            isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'
          }`}
        >
          <div className="flex flex-col items-center justify-center space-y-4">
            <svg className={`w-12 h-12 ${isDragging ? 'text-indigo-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <div>
              <p className="text-lg font-medium text-slate-700" data-testid="drop-text">
                {isDragging ? 'Drop file to upload' : 'Click or Drag & Drop file here'}
              </p>
              <p className="text-sm text-slate-500 mt-1">Accepts any file for testing purposes</p>
            </div>
          </div>
          <input 
            type="file" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFileChange}
            data-testid="file-input"
          />
        </div>

        {/* File Details & Action */}
        {selectedFile && (
          <div className="mt-8 p-4 border border-slate-200 rounded-lg flex items-center justify-between bg-white" data-testid="file-preview">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded bg-indigo-100 flex items-center justify-center text-indigo-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-slate-900 truncate max-w-[200px] md:max-w-xs" data-testid="file-name">{selectedFile.name}</p>
                <p className="text-xs text-slate-500" data-testid="file-size">{(selectedFile.size / 1024).toFixed(2)} KB</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {uploadStatus === 'idle' && (
                <button 
                  onClick={handleUpload}
                  data-testid="upload-btn"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md transition shadow-sm text-sm"
                >
                  Upload File
                </button>
              )}
              {uploadStatus === 'uploading' && (
                <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium px-4 py-2" data-testid="upload-loading">
                  <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                  Uploading...
                </div>
              )}
              {uploadStatus === 'success' && (
                <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium px-4 py-2" data-testid="upload-success">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Uploaded
                </div>
              )}
              <button 
                onClick={() => { setSelectedFile(null); setUploadStatus('idle'); }}
                className="p-2 text-slate-400 hover:bg-slate-100 rounded-md transition"
                data-testid="remove-file-btn"
                title="Remove file"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
