'use client';

import { useState, useRef } from 'react';
import CodeEditor from '@/components/CodeEditor';
import DiffView from '@/components/DiffView';
import FileUpload from '@/components/FileUpload';
import LanguageSelector from '@/components/LanguageSelector';

export default function Home() {
  const [originalCode, setOriginalCode] = useState('');
  const [refactoredCode, setRefactoredCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [language, setLanguage] = useState('javascript');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleRefactor = async () => {
    if (!originalCode.trim()) {
      setError('Please provide some code to refactor');
      return;
    }

    setIsLoading(true);
    setError('');
    setRefactoredCode('');

    try {
      const response = await fetch('/api/refactor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          code: originalCode,
          language 
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to refactor code');
      }

      const data = await response.json();
      setRefactoredCode(data.refactoredCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (content: string, detectedLanguage: string) => {
    setOriginalCode(content);
    setLanguage(detectedLanguage);
    setRefactoredCode('');
  };

  const handleClear = () => {
    setOriginalCode('');
    setRefactoredCode('');
    setError('');
  };

  const handleCopyRefactored = () => {
    navigator.clipboard.writeText(refactoredCode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-[1800px] mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">AI Code Refactor</h1>
                <p className="text-sm text-slate-400">Intelligent code improvement powered by AI</p>
              </div>
            </div>
            <div className="flex gap-3">
              <LanguageSelector value={language} onChange={setLanguage} />
              <button
                onClick={handleClear}
                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1800px] mx-auto px-6 py-8">
        <div className="space-y-6">
          {/* File Upload */}
          <FileUpload onFileUpload={handleFileUpload} />

          {/* Code Editors Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CodeEditor
              title="Original Code"
              value={originalCode}
              onChange={setOriginalCode}
              language={language}
              readOnly={false}
            />
            <CodeEditor
              title="Refactored Code"
              value={refactoredCode}
              onChange={() => {}}
              language={language}
              readOnly={true}
              onCopy={handleCopyRefactored}
            />
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Refactor Button */}
          <button
            onClick={handleRefactor}
            disabled={isLoading || !originalCode.trim()}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:from-slate-700 disabled:to-slate-600 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-all shadow-lg hover:shadow-cyan-500/25 disabled:shadow-none flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Refactoring Code...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Refactor Code
              </>
            )}
          </button>

          {/* Diff View Section - Only shown when refactored code exists */}
          {refactoredCode && (
            <div className="mt-12 pt-8 border-t border-slate-700/50">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Code Comparison</h2>
                <p className="text-slate-400">Review the changes between original and refactored code</p>
              </div>
              <DiffView
                original={originalCode}
                refactored={refactoredCode}
                language={language}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}