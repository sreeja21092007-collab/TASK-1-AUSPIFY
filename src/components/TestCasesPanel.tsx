import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Play, XCircle } from 'lucide-react';
import { SAMPLE_OUTPUT_SECTIONS } from '../data/projectContent';
import { executeAllTestCases, TestCaseResult } from '../utils/testSuite';

export const TestCasesPanel: React.FC = () => {
  const initialResults = useMemo(() => executeAllTestCases(), []);
  const [results, setResults] = useState<TestCaseResult[]>(initialResults);
  const [expandedId, setExpandedId] = useState<string | null>('add-multiple');
  const [lastRunTime, setLastRunTime] = useState<string | null>(null);

  const passCount = results.filter((r) => r.passed).length;

  const handleRunTests = () => {
    const fresh = executeAllTestCases();
    setResults(fresh);
    setLastRunTime(new Date().toLocaleTimeString());
  };

  return (
    <div className="space-y-10">
      {/* Interactive Test Cases */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Test Cases &amp; Verification
            </h2>
            <p className="text-sm text-slate-600 mt-1 tabular-nums">
              {passCount} of {results.length} scenarios passing against the console simulation engine
              {lastRunTime ? ` · Last run at ${lastRunTime}` : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRunTests}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-600 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            Run All Tests
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 pl-5 pr-3 w-20">ID</th>
                  <th className="py-3 px-3">Scenario</th>
                  <th className="py-3 px-3">Expected Result</th>
                  <th className="py-3 px-3 w-28">Result</th>
                  <th className="py-3 pl-3 pr-5 w-24 text-right">Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {results.map((result) => {
                  const isExpanded = expandedId === result.spec.id;
                  return (
                    <React.Fragment key={result.spec.id}>
                      <tr className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3.5 pl-5 pr-3 font-mono text-xs text-slate-500 tabular-nums align-top">
                          {result.spec.number}
                        </td>
                        <td className="py-3.5 px-3 align-top">
                          <div className="font-medium text-slate-900">{result.spec.title}</div>
                          <div className="text-xs font-mono text-slate-500 mt-0.5">
                            Inputs: {result.spec.inputs.map((i) => JSON.stringify(i)).join(' -> ')}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-slate-600 text-xs leading-relaxed align-top max-w-sm">
                          {result.spec.expectedSummary}
                        </td>
                        <td className="py-3.5 px-3 align-top">
                          {result.passed ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap">
                              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                              Passed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 whitespace-nowrap">
                              <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                              Failed
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pl-3 pr-5 text-right align-top">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId(isExpanded ? null : result.spec.id)
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-900 whitespace-nowrap cursor-pointer"
                          >
                            {isExpanded ? 'Hide' : 'View'}
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr>
                          <td colSpan={5} className="bg-slate-950 px-5 py-4">
                            <pre className="font-mono text-xs leading-5 text-slate-200 overflow-x-auto whitespace-pre">
                              {result.transcript.trim()}
                            </pre>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Sample Console Output */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Sample Console Output
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Formatted terminal transcripts for every core operation and validation branch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SAMPLE_OUTPUT_SECTIONS.map((section) => (
            <div
              key={section.id}
              className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden flex flex-col"
            >
              <div className="px-4 py-3 border-b border-slate-800 bg-slate-900">
                <h3 className="text-xs font-semibold text-slate-200">{section.title}</h3>
              </div>
              <pre className="p-4 font-mono text-xs leading-5 text-slate-200 overflow-x-auto whitespace-pre flex-1">
                {section.output}
              </pre>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
