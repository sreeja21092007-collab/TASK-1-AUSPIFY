/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Download } from 'lucide-react';
import { ConsoleWorkspace } from './components/ConsoleWorkspace';
import { SourceCodePanel } from './components/SourceCodePanel';
import { TestCasesPanel } from './components/TestCasesPanel';
import { CommandsPanel } from './components/CommandsPanel';
import { SubmissionPanel } from './components/SubmissionPanel';
import { PROJECT_FILES } from './data/projectContent';
import { createZipBlob, triggerDownload } from './utils/zip';

type ActiveTab = 'console' | 'source' | 'tests' | 'commands' | 'submission';

const NAV_ITEMS: Array<{ id: ActiveTab; label: string }> = [
  { id: 'console', label: 'Console' },
  { id: 'source', label: 'Source Code' },
  { id: 'tests', label: 'Test Cases' },
  { id: 'commands', label: 'Commands' },
  { id: 'submission', label: 'Submission' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('console');

  const handleDownloadZip = () => {
    const zipBlob = createZipBlob(
      PROJECT_FILES.map((file) => ({
        path: file.path,
        content: file.content,
      }))
    );
    triggerDownload(zipBlob, 'StudentManagementSystem.zip');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-zone top bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('console');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Auspify Task 1
          </a>

          <nav
            aria-label="Project sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                    isActive
                      ? 'text-slate-900 border-sky-700'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleDownloadZip}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download ZIP
          </button>
        </div>

        {/* Mobile tab strip */}
        <nav
          aria-label="Project sections mobile"
          className="md:hidden flex items-center gap-4 px-6 pb-2.5 overflow-x-auto text-xs font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`py-1 border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-slate-900 border-sky-700'
                    : 'border-transparent text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main id="top" className="flex-1 w-full max-w-[1280px] mx-auto px-6 py-8 lg:py-10 space-y-8">
        {/* Clean editorial hero — zero pills, single focal headline */}
        <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Java 17
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              Core Java
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              OOP
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              ArrayList
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              Console Application
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Student Management System
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-[65ch]">
              Test the console application live, inspect the complete Java 17 source code and
              README, verify every required scenario, or download the submission-ready folder.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 tabular-nums shrink-0">
            <div>
              <span className="text-slate-400">Files</span>{' '}
              <span className="font-semibold text-slate-900">3</span>
            </div>
            <div>
              <span className="text-slate-400">Java Classes</span>{' '}
              <span className="font-semibold text-slate-900">2</span>
            </div>
            <div>
              <span className="text-slate-400">Test Scenarios</span>{' '}
              <span className="font-semibold text-slate-900">10</span>
            </div>
            <div>
              <span className="text-slate-400">Dependencies</span>{' '}
              <span className="font-semibold text-slate-900">0</span>
            </div>
          </div>
        </section>

        {/* Active workspace panel */}
        <section aria-live="polite">
          {activeTab === 'console' && <ConsoleWorkspace />}
          {activeTab === 'source' && <SourceCodePanel />}
          {activeTab === 'tests' && <TestCasesPanel />}
          {activeTab === 'commands' && <CommandsPanel />}
          {activeTab === 'submission' && <SubmissionPanel />}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1280px] mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
          <span>Auspify Java Internship · Task 1 · Student Management System</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('source')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              View Java Files
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('submission')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Viva Guide
            </button>
            <button
              type="button"
              onClick={handleDownloadZip}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Download Project ZIP
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
