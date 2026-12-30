import React, { useState } from 'react';
import { Check, Copy, FolderOpen } from 'lucide-react';
import { COMMAND_STEPS, TASK_BRIEF_IMAGE } from '../data/projectContent';

export const CommandsPanel: React.FC = () => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  const handleCopy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      window.setTimeout(() => setCopiedCmd(null), 1800);
    } catch {
      setCopiedCmd(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">
          Compilation &amp; Execution Commands
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Run these exact commands in any terminal with JDK 17 or newer installed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          {COMMAND_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                  {item.step}.
                </span>
                <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-950 px-4 py-3">
                <code className="font-mono text-xs sm:text-sm text-slate-100 overflow-x-auto whitespace-nowrap">
                  {item.command}
                </code>
                <button
                  type="button"
                  onClick={() => handleCopy(item.command)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedCmd === item.command ? (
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
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FolderOpen className="w-4 h-4 text-slate-500" aria-hidden="true" />
              Project Structure
            </div>
            <pre className="mt-3 rounded-lg bg-slate-50 border border-slate-200 p-4 font-mono text-xs leading-6 text-slate-700">
{`StudentManagementSystem/
├── Student.java
├── StudentManagementSystem.java
└── README.md`}
            </pre>
            <p className="text-xs text-slate-500 mt-3 leading-relaxed">
              Both Java files reside in the default package so they compile together directly using{' '}
              <span className="font-mono text-slate-700">javac Student.java StudentManagementSystem.java</span>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900">
                Auspify Task 1 Brief Reference
              </h3>
            </div>
            <div className="p-4">
              {!imageError ? (
                <img
                  src={TASK_BRIEF_IMAGE}
                  alt="Auspify Task 1 Easy — Student Management System brief outlining workflow steps, skills, and key features"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-auto rounded-lg border border-slate-200 object-contain"
                />
              ) : (
                <div className="rounded-lg bg-slate-100 border border-slate-200 p-6 text-center text-xs text-slate-600">
                  Auspify Task 1 (Easy) — Student Management System reference brief: create Student class, insert records, display all students, search by ID, and store data using ArrayList.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
