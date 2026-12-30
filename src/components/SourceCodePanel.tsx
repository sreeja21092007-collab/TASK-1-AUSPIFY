import React, { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { PROJECT_FILES, ProjectFile } from '../data/projectContent';
import { downloadTextFile } from '../utils/zip';

const JAVA_KEYWORDS = new Set([
  'public',
  'private',
  'class',
  'static',
  'final',
  'void',
  'new',
  'return',
  'if',
  'else',
  'while',
  'for',
  'switch',
  'case',
  'default',
  'break',
  'continue',
  'try',
  'catch',
  'finally',
  'throw',
  'import',
  'true',
  'false',
  'null',
  'this',
  'int',
  'double',
  'boolean',
]);

function renderJavaLine(line: string): React.ReactNode {
  const trimmed = line.trim();
  if (
    trimmed.startsWith('//') ||
    trimmed.startsWith('/*') ||
    trimmed.startsWith('*') ||
    trimmed.endsWith('*/')
  ) {
    return <span className="text-slate-400 italic">{line || ' '}</span>;
  }

  const tokens: React.ReactNode[] = [];
  const regex = /("(?:\\.|[^"\\])*"|\b[A-Za-z_][A-Za-z0-9_]*\b|@[A-Za-z]+|\b\d+(?:\.\d+)?\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('"')) {
      tokens.push(
        <span key={keyIdx++} className="text-emerald-300">
          {token}
        </span>
      );
    } else if (token.startsWith('@')) {
      tokens.push(
        <span key={keyIdx++} className="text-amber-300">
          {token}
        </span>
      );
    } else if (JAVA_KEYWORDS.has(token)) {
      tokens.push(
        <span key={keyIdx++} className="text-sky-300 font-medium">
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      tokens.push(
        <span key={keyIdx++} className="text-amber-200">
          {token}
        </span>
      );
    } else if (/^[A-Z]/.test(token)) {
      tokens.push(
        <span key={keyIdx++} className="text-indigo-200">
          {token}
        </span>
      );
    } else {
      tokens.push(token);
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }

  return tokens.length > 0 ? tokens : ' ';
}

function renderMarkdownLine(line: string): React.ReactNode {
  if (line.startsWith('#')) {
    return <span className="text-sky-300 font-semibold">{line}</span>;
  }
  if (line.startsWith('```')) {
    return <span className="text-amber-300">{line}</span>;
  }
  if (line.trim().startsWith('- ')) {
    return <span className="text-slate-100">{line}</span>;
  }
  return line || ' ';
}

export const SourceCodePanel: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ProjectFile['id']>('student');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFile = PROJECT_FILES.find((f) => f.id === selectedId) ?? PROJECT_FILES[0];
  const lines = activeFile.content.replace(/\n$/, '').split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedId(activeFile.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Project Source Files
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Complete, compile-ready Java 17 source code and GitHub README matching your required folder structure.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 self-start sm:self-auto">
          {PROJECT_FILES.map((file) => {
            const active = file.id === activeFile.id;
            return (
              <button
                key={file.id}
                type="button"
                onClick={() => setSelectedId(file.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {file.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 bg-slate-900">
          <div className="min-w-0">
            <p className="font-mono text-xs text-slate-200 truncate">{activeFile.path}</p>
            <p className="text-xs text-slate-400 mt-0.5 truncate">{activeFile.summary}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedId === activeFile.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => downloadTextFile(activeFile.content, activeFile.name)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-sky-700 hover:bg-sky-600 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download
            </button>
          </div>
        </div>

        <div className="overflow-auto console-scroll max-h-[600px] py-4">
          <table className="w-full border-collapse font-mono text-[13px] leading-6">
            <tbody>
              {lines.map((line, idx) => (
                <tr key={idx} className="hover:bg-slate-900/60">
                  <td className="w-12 select-none pr-4 pl-4 text-right text-slate-600 tabular-nums align-top">
                    {idx + 1}
                  </td>
                  <td className="pr-6 text-slate-100 whitespace-pre">
                    {activeFile.language === 'java'
                      ? renderJavaLine(line)
                      : renderMarkdownLine(line)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-500 tabular-nums">
        {lines.length} lines · Standard JDK 17 only · Zero external dependencies
      </p>
    </div>
  );
};
