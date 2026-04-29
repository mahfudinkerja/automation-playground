import { useState } from 'react';

export default function Sortable() {
  const [items, setItems] = useState([
    { id: '1', text: 'Task 1: Define Automation Scope' },
    { id: '2', text: 'Task 2: Select Test Framework' },
    { id: '3', text: 'Task 3: Write E2E Scripts' },
    { id: '4', text: 'Task 4: Setup CI/CD Pipeline' },
  ]);

  const [draggedId, setDraggedId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); 
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedId || draggedId === targetId) return;

    const draggedIndex = items.findIndex(t => t.id === draggedId);
    const targetIndex = items.findIndex(t => t.id === targetId);

    const newItems = [...items];
    const [removed] = newItems.splice(draggedIndex, 1);
    newItems.splice(targetIndex, 0, removed);

    setItems(newItems);
    setDraggedId(null);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="sortable-title">Sortable Lists</h2>
        <p className="text-slate-600 mb-8">Test re-ordering elements. This differs from single-target Drop Zones. You must carefully calculate coordinates for sibling displacement during Drag-and-Drop.</p>

        <div className="bg-slate-50 p-4 border border-slate-200 rounded-lg">
          <ul className="space-y-2 relative" data-testid="sortable-list">
            {items.map((item, index) => (
              <li
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, item.id)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, item.id)}
                onDragEnd={() => setDraggedId(null)}
                data-testid={`sortable-item-${item.id}`}
                className={`p-4 border bg-white rounded shadow-sm text-slate-700 font-medium cursor-grab flex items-center gap-3 transition-all ${
                  draggedId === item.id ? 'opacity-50 border-indigo-500 scale-95' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="text-slate-400 cursor-grab px-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                  </svg>
                </div>
                {item.text}
                <div className="ml-auto text-xs font-mono bg-slate-100 text-slate-500 px-2 py-1 rounded" data-testid={`item-index-${item.id}`}>
                  Index: {index}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
