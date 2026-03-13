import { useMemo } from 'react';

interface DiffViewProps {
  original: string;
  refactored: string;
  language: string;
}

interface DiffLine {
  type: 'added' | 'removed' | 'unchanged';
  content: string;
  lineNumber: number;
}

export default function DiffView({ original, refactored, language }: DiffViewProps) {
  const { leftLines, rightLines } = useMemo(() => {
    const originalLines = original.split('\n');
    const refactoredLines = refactored.split('\n');

    const left: DiffLine[] = originalLines.map((line, index) => ({
      type: 'unchanged' as const,
      content: line,
      lineNumber: index + 1,
    }));

    const right: DiffLine[] = refactoredLines.map((line, index) => ({
      type: 'unchanged' as const,
      content: line,
      lineNumber: index + 1,
    }));

    // Simple diff algorithm - mark lines that are different
    const maxLength = Math.max(originalLines.length, refactoredLines.length);
    
    for (let i = 0; i < maxLength; i++) {
      const origLine = originalLines[i] || '';
      const refLine = refactoredLines[i] || '';
      
      if (origLine !== refLine) {
        if (i < left.length) {
          left[i].type = 'removed';
        }
        if (i < right.length) {
          right[i].type = 'added';
        }
      }
    }

    return { leftLines: left, rightLines: right };
  }, [original, refactored]);

  const renderDiffPanel = (lines: DiffLine[], title: string) => (
    <div className="flex-1 bg-slate-800/50 rounded-lg border border-slate-700/50 overflow-hidden">
      <div className="px-4 py-3 bg-slate-900/50 border-b border-slate-700/50">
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
      </div>
      <div className="overflow-auto h-[600px]">
        <table className="w-full font-mono text-sm">
          <tbody>
            {lines.map((line, index) => (
              <tr
                key={index}
                className={`
                  ${line.type === 'added' ? 'bg-green-900/20' : ''}
                  ${line.type === 'removed' ? 'bg-red-900/20' : ''}
                  hover:bg-slate-700/30 transition-colors
                `}
              >
                <td className="px-4 py-1 text-slate-600 select-none text-right border-r border-slate-700/30 w-12">
                  {line.lineNumber}
                </td>
                <td
                  className={`
                    px-4 py-1 whitespace-pre-wrap break-all
                    ${line.type === 'added' ? 'text-green-300' : ''}
                    ${line.type === 'removed' ? 'text-red-300' : 'text-slate-200'}
                  `}
                >
                  {line.type === 'added' && (
                    <span className="text-green-400 mr-2 select-none">+</span>
                  )}
                  {line.type === 'removed' && (
                    <span className="text-red-400 mr-2 select-none">-</span>
                  )}
                  {line.content || '\u00A0'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-4 py-2 bg-slate-900/30 border-t border-slate-700/50 text-xs text-slate-500">
        {lines.filter(l => l.type === 'removed').length > 0 && (
          <span className="text-red-400 mr-4">
            -{lines.filter(l => l.type === 'removed').length} lines
          </span>
        )}
        {lines.filter(l => l.type === 'added').length > 0 && (
          <span className="text-green-400">
            +{lines.filter(l => l.type === 'added').length} lines
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm text-slate-400">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span>Side-by-side comparison</span>
        <div className="flex-1"></div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-red-900/40 border border-red-500/50 rounded"></span>
            Removed
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-green-900/40 border border-green-500/50 rounded"></span>
            Added
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {renderDiffPanel(leftLines, 'Original')}
        {renderDiffPanel(rightLines, 'Refactored')}
      </div>
    </div>
  );
}
