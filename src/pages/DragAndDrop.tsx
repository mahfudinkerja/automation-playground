import { useState } from 'react';

interface Task {
  id: string;
  content: string;
}

const initialTasks: Task[] = [
  { id: 'task-1', content: 'Write E2E Tests' },
  { id: 'task-2', content: 'Configure CI Pipeline' },
  { id: 'task-3', content: 'Review Pull Requests' },
  { id: 'task-4', content: 'Update Documentation' },
];

export default function DragAndDrop() {
  const [todo, setTodo] = useState<Task[]>(initialTasks);
  const [done, setDone] = useState<Task[]>([]);
  const [draggedItem, setDraggedItem] = useState<Task | null>(null);
  const [sourceList, setSourceList] = useState<'todo' | 'done' | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, item: Task, source: 'todo' | 'done') => {
    setDraggedItem(item);
    setSourceList(source);
    e.dataTransfer.effectAllowed = 'move';
    // Firefox requires setting data to drag
    e.dataTransfer.setData('text/plain', item.id);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetList: 'todo' | 'done') => {
    e.preventDefault();
    if (!draggedItem || sourceList === targetList) return;

    if (sourceList === 'todo' && targetList === 'done') {
      setTodo(todo.filter(t => t.id !== draggedItem.id));
      setDone([...done, draggedItem]);
    } else if (sourceList === 'done' && targetList === 'todo') {
      setDone(done.filter(t => t.id !== draggedItem.id));
      setTodo([...todo, draggedItem]);
    }

    setDraggedItem(null);
    setSourceList(null);
  };

  const resetBoard = () => {
    setTodo(initialTasks);
    setDone([]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800" data-testid="dnd-title">Drag and Drop</h2>
          <button 
            onClick={resetBoard}
            data-testid="reset-board-btn"
            className="text-sm px-3 py-1.5 border border-slate-300 rounded hover:bg-slate-50 transition"
          >
            Reset Board
          </button>
        </div>
        
        <p className="text-slate-600 mb-8">Test your framework's ability to trigger HTML5 Drag and Drop events across different zones.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* TO DO Column */}
          <div 
            className="bg-slate-50 rounded-xl border-2 border-dashed border-slate-300 p-4 min-h-[300px]"
            data-testid="board-todo"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'todo')}
          >
            <h3 className="font-semibold text-slate-700 mb-4 flex items-center justify-between">
              To Do
              <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs" data-testid="todo-count">{todo.length}</span>
            </h3>
            <div className="space-y-3">
              {todo.map(task => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task, 'todo')}
                  data-testid={task.id}
                  className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 cursor-grab active:cursor-grabbing hover:border-indigo-300 transition-colors"
                >
                  {task.content}
                </div>
              ))}
              {todo.length === 0 && (
                <div className="text-sm text-slate-400 text-center py-8 italic border-2 border-transparent" data-testid="todo-empty">
                  Drop items here
                </div>
              )}
            </div>
          </div>

          {/* DONE Column */}
          <div 
            className="bg-indigo-50/50 rounded-xl border-2 border-dashed border-indigo-200 p-4 min-h-[300px]"
            data-testid="board-done"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'done')}
          >
            <h3 className="font-semibold text-indigo-900 mb-4 flex items-center justify-between">
              Done
              <span className="bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded-full text-xs" data-testid="done-count">{done.length}</span>
            </h3>
            <div className="space-y-3">
              {done.map(task => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task, 'done')}
                  data-testid={task.id}
                  className="bg-indigo-600 text-white p-4 rounded-lg shadow-sm border border-indigo-700 cursor-grab active:cursor-grabbing"
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {task.content}
                  </span>
                </div>
              ))}
              {done.length === 0 && (
                <div className="text-sm text-indigo-300 text-center py-8 italic border-2 border-transparent" data-testid="done-empty">
                  Drop items here
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
