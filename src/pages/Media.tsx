import { useRef, useState, useEffect } from 'react';

export default function Media() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleTimeUpdate = () => setCurrentTime(video.currentTime);

    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="media-title">HTML5 Media Player</h2>
        <p className="text-slate-600 mb-8">Test triggering media events. The native video controls reside in a Shadow DOM. Often, automation must use `.invoke('play')` on the element.</p>

        <div className="flex flex-col items-center bg-slate-100 p-6 rounded-lg border border-slate-200">
          <video 
            ref={videoRef}
            controls 
            width="400"
            className="rounded shadow bg-black"
            data-testid="video-player"
          >
            {/* Using a free open source sample video */}
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
            Your browser does not support HTML video.
          </video>
          
          <div className="w-full mt-6 bg-white p-4 rounded border border-slate-200 flex justify-between items-center text-sm shadow-sm">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-500">Status:</span>
              <span 
                className={`font-bold px-2 rounded ${isPlaying ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}
                data-testid="video-status"
              >
                {isPlaying ? 'PLAYING' : 'PAUSED'}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-500">Time:</span>
              <span className="font-mono bg-slate-100 px-2 rounded text-slate-800" data-testid="video-time">
                {currentTime.toFixed(2)}s
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
