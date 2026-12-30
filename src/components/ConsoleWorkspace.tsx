import React, { useEffect, useRef, useState } from 'react';
import { CornerDownLeft, RotateCcw, Users } from 'lucide-react';
import {
  ConsoleState,
  StudentRecord,
  createInitialConsoleState,
  getPromptForStep,
  submitConsoleInput,
} from '../utils/javaConsoleEngine';

const DEMO_STUDENTS: StudentRecord[] = [
  { id: 101, name: 'Aarav Sharma', marks: 92.5 },
  { id: 102, name: 'Priya Nair', marks: 88.0 },
  { id: 103, name: 'Rohan Verma', marks: 76.5 },
];

export const ConsoleWorkspace: React.FC = () => {
  const [state, setState] = useState<ConsoleState>(() => createInitialConsoleState());
  const [inputValue, setInputValue] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [state.lines]);

  const handleSubmit = (value?: string) => {
    const raw = value !== undefined ? value : inputValue;
    if (state.step === 'EXITED') {
      return;
    }
    setState((prev) => submitConsoleInput(prev, raw));
    if (value === undefined) {
      setInputValue('');
    }
    inputRef.current?.focus();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit();
  };

  const handleRestart = () => {
    setState(createInitialConsoleState());
    setInputValue('');
    inputRef.current?.focus();
  };

  const handleLoadSample = () => {
    let next = createInitialConsoleState(DEMO_STUDENTS);
    next = submitConsoleInput(next, '2');
    setState(next);
    setInputValue('');
    inputRef.current?.focus();
  };

  const prompt = getPromptForStep(state.step);
  const isExited = state.step === 'EXITED';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Interactive Java Console Stage */}
      <div className="lg:col-span-8 flex flex-col rounded-xl border border-slate-800 bg-slate-950 overflow-hidden min-h-[540px] max-h-[640px]">
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-slate-800 bg-slate-900">
          <span className="font-mono text-xs text-slate-300 truncate">
            java StudentManagementSystem
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleLoadSample}
              className="px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Load Sample Students
            </button>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Restart
            </button>
          </div>
        </div>

        <div
          className="flex-1 overflow-y-auto console-scroll p-5 font-mono text-[13px] leading-6 text-slate-200 space-y-0.5"
          onClick={() => inputRef.current?.focus()}
        >
          {state.lines.map((line) => {
            let colorClass = 'text-slate-200';
            if (line.kind === 'input') colorClass = 'text-sky-300 font-medium';
            else if (line.kind === 'error') colorClass = 'text-rose-400';
            else if (line.kind === 'success') colorClass = 'text-emerald-400';
            else if (line.kind === 'header') colorClass = 'text-slate-100 font-semibold';

            return (
              <div key={line.id} className={`whitespace-pre-wrap break-words ${colorClass}`}>
                {line.text === '' ? '\u00A0' : line.text}
              </div>
            );
          })}
          <div ref={endRef} />
        </div>

        <div className="border-t border-slate-800 bg-slate-900/90 p-3 space-y-2.5">
          {state.step === 'MENU' && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 mr-1">Quick choice:</span>
              {[
                { key: '1', label: '1. Add Student' },
                { key: '2', label: '2. View All' },
                { key: '3', label: '3. Search ID' },
                { key: '4', label: '4. Exit' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSubmit(item.key)}
                  className="px-2.5 py-1 text-xs font-mono text-slate-200 bg-slate-800 hover:bg-sky-700 hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
            <label
              htmlFor="console-stdin"
              className="font-mono text-xs text-sky-300 whitespace-nowrap shrink-0 hidden sm:inline"
            >
              {prompt}
            </label>
            <input
              ref={inputRef}
              id="console-stdin"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isExited}
              placeholder={isExited ? 'Session ended — click Restart to run again' : prompt}
              autoComplete="off"
              className="flex-1 min-w-0 px-3 py-2 rounded-md bg-slate-950 border border-slate-700 text-slate-100 font-mono text-sm placeholder:text-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isExited}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-sky-700 hover:bg-sky-600 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <CornerDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Enter
            </button>
          </form>
        </div>
      </div>

      {/* Right: Live ArrayList<Student> Inspector */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        <div className="flex-1 flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">ArrayList&lt;Student&gt; Memory</h3>
              <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                size() = {state.students.length} · in-memory session state
              </p>
            </div>
            <Users className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          </div>

          <div className="flex-1 p-4 overflow-y-auto console-scroll">
            {state.students.length === 0 ? (
              <div className="h-full min-h-[180px] flex flex-col items-center justify-center text-center px-4">
                <p className="text-sm font-medium text-slate-700">The list is empty</p>
                <p className="text-xs text-slate-500 mt-1.5 max-w-[24ch] leading-relaxed">
                  Add a student in the console or click Load Sample Students to inspect stored objects.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {state.students.map((student, index) => {
                  const wasVisited = state.lastSearch?.visitedIndices.includes(index) ?? false;
                  const isFound = state.lastSearch?.foundIndex === index;
                  const isNewlyAdded =
                    state.lastAddedId === student.id && state.lastSearch === null;

                  let rowHighlight = '';
                  let statusLabel = '';
                  if (isFound) {
                    rowHighlight = 'bg-emerald-50/80';
                    statusLabel = 'Match found';
                  } else if (wasVisited) {
                    rowHighlight = 'bg-slate-50';
                    statusLabel = 'Checked';
                  } else if (isNewlyAdded) {
                    rowHighlight = 'bg-sky-50/70';
                    statusLabel = 'Added';
                  }

                  return (
                    <div
                      key={student.id}
                      className={`px-3 py-3 rounded-lg transition-colors ${rowHighlight}`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-mono tabular-nums">
                        <span>index [{index}] · id = {student.id}</span>
                        {statusLabel && (
                          <span
                            className={`font-sans font-medium ${
                              isFound
                                ? 'text-emerald-700'
                                : isNewlyAdded
                                ? 'text-sky-700'
                                : 'text-slate-500'
                            }`}
                          >
                            {statusLabel}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline justify-between gap-3 mt-1">
                        <span className="text-sm font-medium text-slate-900 truncate">
                          {student.name}
                        </span>
                        <span className="text-xs font-mono text-slate-700 tabular-nums shrink-0">
                          {student.marks.toFixed(2)} / 100
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {state.lastSearch && (
            <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 text-xs text-slate-600 tabular-nums">
              Last search for ID <span className="font-mono font-medium text-slate-900">{state.lastSearch.targetId}</span>
              {' · '}
              {state.lastSearch.visitedIndices.length} item
              {state.lastSearch.visitedIndices.length === 1 ? '' : 's'} checked
              {' · '}
              <span
                className={`font-medium ${
                  state.lastSearch.foundIndex !== null ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {state.lastSearch.foundIndex !== null ? 'Found' : 'Not found'}
              </span>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
          <h3 className="text-sm font-semibold text-slate-900">Active Input Rules</h3>
          <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600 leading-relaxed">
            <li>Student ID must be a unique positive integer.</li>
            <li>Name cannot be empty or contain only numbers.</li>
            <li>Marks must be a number from 0 to 100 inclusive.</li>
            <li>Scanner reads full lines via nextLine() to avoid skipped prompts.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
