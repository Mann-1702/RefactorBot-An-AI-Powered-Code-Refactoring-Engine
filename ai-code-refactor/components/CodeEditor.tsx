interface CodeEditorProps {
  title: string;
  value: string;
  onChange: (value: string) => void;
  language: string;
  readOnly?: boolean;
  onCopy?: () => void;
}

export default function CodeEditor({
  title,
  value,
  onChange,
  language,
  readOnly = false,
  onCopy,
}: CodeEditorProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    if (onCopy) onCopy();
  };

  return (
    <div className="bg-slate-800/50 rounded-lg border border-slate-700/50 overflow-hidden backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/50 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          </div>
          <h3 className="text-sm font-semibold text-slate-300">{title}</h3>
          <span className="text-xs text-slate-500 px-2 py-0.5 bg-slate-800 rounded">
            {language}
          </span>
        </div>
        {value && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-md transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy
          </button>
        )}
      </div>
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          readOnly={readOnly}
          placeholder={readOnly ? "Refactored code will appear here..." : "Paste your code here..."}
          className="w-full h-[500px] p-4 bg-transparent text-slate-100 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500/50 placeholder:text-slate-600"
          spellCheck={false}
        />
        {!value && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center text-slate-600">
              <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              <p className="text-sm">{readOnly ? "No refactored code yet" : "Start by pasting code or uploading a file"}</p>
            </div>
          </div>
        )}
      </div>
      {value && (
        <div className="px-4 py-2 bg-slate-900/30 border-t border-slate-700/50 text-xs text-slate-500">
          {value.split('\n').length} lines · {value.length} characters
        </div>
      )}
    </div>
  );
}
