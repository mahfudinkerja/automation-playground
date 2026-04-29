import { useState, useRef } from 'react';

export default function WysiwygEditor() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [htmlContent, setHtmlContent] = useState('');

  const execCmd = (command: string) => {
    document.execCommand(command, false, '');
    if (editorRef.current) {
      setHtmlContent(editorRef.current.innerHTML);
    }
  };

  const handleInput = () => {
    if (editorRef.current) {
      setHtmlContent(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold mb-6 text-slate-800" data-testid="editor-title">Rich Text Editor</h2>
        <p className="text-slate-600 mb-8">Test `contenteditable` elements. You cannot just `.type()` into this like a normal input. You must focus it, type sequences, and simulate formatting.</p>

        <div className="border border-slate-300 rounded-lg overflow-hidden flex flex-col">
          {/* Toolbar */}
          <div className="bg-slate-100 border-b border-slate-300 p-2 flex gap-2">
            <button 
              onClick={() => execCmd('bold')} 
              data-testid="format-bold"
              className="w-8 h-8 flex items-center justify-center font-bold hover:bg-slate-200 rounded text-slate-700 bg-white shadow-sm"
              title="Bold"
            >B</button>
            <button 
              onClick={() => execCmd('italic')} 
              data-testid="format-italic"
              className="w-8 h-8 flex items-center justify-center italic hover:bg-slate-200 rounded text-slate-700 bg-white shadow-sm"
              title="Italic"
            >I</button>
            <button 
              onClick={() => execCmd('underline')} 
              data-testid="format-underline"
              className="w-8 h-8 flex items-center justify-center hover:bg-slate-200 rounded text-slate-700 bg-white shadow-sm underline"
              title="Underline"
            >U</button>
          </div>
          
          {/* Editor Area */}
          <div 
            ref={editorRef}
            contentEditable
            onInput={handleInput}
            data-testid="rich-text-area"
            className="p-4 min-h-[200px] outline-none text-slate-800 focus:bg-slate-50"
            dangerouslySetInnerHTML={{ __html: 'Start editing <i>here...</i>' }}
          ></div>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-slate-500 uppercase mb-2">Raw HTML Output:</h3>
          <div 
            className="w-full bg-slate-900 text-slate-300 font-mono text-sm p-4 rounded-lg min-h-[60px] break-all"
            data-testid="editor-output"
          >
            {htmlContent || 'Start editing <i>here...</i>'}
          </div>
        </div>

      </div>
    </div>
  );
}
