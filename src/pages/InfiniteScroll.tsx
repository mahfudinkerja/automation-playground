import { useState, useRef, useEffect, useCallback } from 'react';

export default function InfiniteScroll() {
  const [items, setItems] = useState<number[]>(Array.from({ length: 20 }, (_, i) => i + 1));
  const [loading, setLoading] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const loadMoreItems = useCallback(() => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setItems((prev) => {
        const nextId = prev[prev.length - 1] + 1;
        return [...prev, ...Array.from({ length: 10 }, (_, i) => nextId + i)];
      });
      setLoading(false);
    }, 1000); // 1s delay to simulate network
  }, [loading]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadMoreItems();
      }
    }, { threshold: 0.1 });

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, [loadMoreItems]);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="scroll-title">Infinite Scroll</h2>
        <p className="text-slate-600 mb-6">Test scrolling to the bottom of a container to trigger lazy-loaded elements.</p>

        <div 
          className="border border-slate-200 rounded-lg h-[400px] overflow-y-auto bg-slate-50 relative p-4 space-y-3"
          data-testid="scroll-container"
        >
          {items.map((item) => (
            <div 
              key={item}
              data-testid={`scroll-item-${item}`}
              className="p-4 bg-white border border-slate-200 shadow-sm rounded-lg flex items-center justify-between"
            >
              <span className="font-medium text-slate-700">Record Item #{item}</span>
              <span className="text-xs text-slate-400">Data Block</span>
            </div>
          ))}

          <div 
            ref={loadMoreRef} 
            data-testid="load-more-trigger"
            className="py-6 flex justify-center items-center"
          >
            {loading ? (
              <div className="flex gap-2 items-center text-indigo-600 text-sm font-medium" data-testid="scroll-loading">
                <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                Loading more data...
              </div>
            ) : (
              <span className="text-sm text-slate-400">Scroll down for more</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
