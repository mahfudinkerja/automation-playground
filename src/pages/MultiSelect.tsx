import { useState, useRef, useEffect } from 'react';

const AVAILABLE_TAGS = ['React', 'Vue', 'Angular', 'Svelte', 'Solid', 'Next.js', 'Nuxt', 'Astro', 'Qwik', 'Remix'];

export default function MultiSelect() {
  const [selectedTags, setSelectedTags] = useState<string[]>(['React', 'Next.js']);
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredTags = AVAILABLE_TAGS.filter(
    t => !selectedTags.includes(t) && t.toLowerCase().includes(inputValue.toLowerCase())
  );

  const addTag = (tag: string) => {
    setSelectedTags([...selectedTags, tag]);
    setInputValue('');
    setIsOpen(false);
  };

  const removeTag = (tag: string) => {
    setSelectedTags(selectedTags.filter(t => t !== tag));
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-4 text-slate-800" data-testid="multi-select-title">Multi-Select & Tags</h2>
        <p className="text-slate-600 mb-8">Test custom inputs where selected values are rendered as DOM nodes instead of natural select options.</p>
        
        <div className="max-w-md w-full relative" ref={containerRef}>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Favorite Frameworks</label>
          
          <div 
            className={`w-full min-h-[46px] p-2 bg-slate-50 border rounded-lg flex flex-wrap gap-2 items-center cursor-text transition-colors ${isOpen ? 'border-indigo-500 ring-4 ring-indigo-500/10' : 'border-slate-300'}`}
            onClick={() => setIsOpen(true)}
            data-testid="multi-select-container"
          >
            {selectedTags.map(tag => (
              <span 
                key={tag} 
                className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-100 text-indigo-800 text-sm font-medium rounded animate-in zoom-in-95"
                data-testid={`tag-${tag.toLowerCase()}`}
              >
                {tag}
                <button 
                  onClick={(e) => { e.stopPropagation(); removeTag(tag); }}
                  className="w-4 h-4 rounded-full flex items-center justify-center hover:bg-indigo-300 transition-colors"
                  data-testid={`remove-tag-${tag.toLowerCase()}`}
                >
                  &times;
                </button>
              </span>
            ))}
            
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && inputValue === '' && selectedTags.length > 0) {
                  removeTag(selectedTags[selectedTags.length - 1]);
                }
              }}
              placeholder={selectedTags.length === 0 ? "Select frameworks..." : ""}
              className="flex-1 min-w-[120px] bg-transparent outline-none text-sm text-slate-700"
              data-testid="multi-select-input"
            />
          </div>

          {isOpen && (
            <div 
              className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 shadow-xl rounded-lg max-h-60 overflow-y-auto z-20"
              data-testid="multi-select-dropdown"
            >
              {filteredTags.length === 0 ? (
                <div className="p-4 text-center text-sm text-slate-500">No options found.</div>
              ) : (
                <ul className="py-2">
                  {filteredTags.map(tag => (
                    <li 
                      key={tag}
                      onClick={() => addTag(tag)}
                      className="px-4 py-2 hover:bg-slate-100 cursor-pointer text-sm text-slate-700"
                      data-testid={`option-${tag.toLowerCase()}`}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
