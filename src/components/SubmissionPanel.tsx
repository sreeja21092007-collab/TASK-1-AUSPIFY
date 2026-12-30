import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import {
  INTERNSHIP_DESCRIPTION,
  OOP_CONCEPTS,
  VIVA_QA,
  VIVA_SCRIPT,
} from '../data/projectContent';

export const SubmissionPanel: React.FC = () => {
  const [copiedBlock, setCopiedBlock] = useState<'desc' | 'viva' | null>(null);
  const [openQaIndex, setOpenQaIndex] = useState<number | null>(0);

  const handleCopy = async (text: string, block: 'desc' | 'viva') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBlock(block);
      window.setTimeout(() => setCopiedBlock(null), 1800);
    } catch {
      setCopiedBlock(null);
    }
  };

  return (
    <div className="space-y-10">
      {/* Project Description for Internship Submission */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Internship Submission Description
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Ready to paste into your Auspify submission portal, LinkedIn summary, or GitHub release notes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(INTERNSHIP_DESCRIPTION, 'desc')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            {copiedBlock === 'desc' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy Description
              </>
            )}
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-sm leading-7 text-slate-700 whitespace-pre-line max-w-[75ch]">
            {INTERNSHIP_DESCRIPTION}
          </p>
        </div>
      </section>

      {/* OOP Concepts Used */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            OOP Concepts Explained
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Clear breakdown of each Object-Oriented Programming principle implemented in this project.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-200">
          {OOP_CONCEPTS.map((concept, idx) => (
            <div key={concept.title} className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-sm font-semibold text-slate-900">
                  {String(idx + 1).padStart(2, '0')}. {concept.title}
                </h3>
                <span className="font-mono text-xs text-slate-500">{concept.location}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mt-2 max-w-[75ch]">
                {concept.explanation}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Viva & Demo Script */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                Viva &amp; Demo Script
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                A concise 60-second explanation tailored for internship reviews.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(VIVA_SCRIPT, 'viva')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedBlock === 'viva' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Script
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm leading-7 text-slate-700 whitespace-pre-line">
              {VIVA_SCRIPT}
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Common Reviewer Questions
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Quick answers to prepare for follow-up questions during your demonstration.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-200 overflow-hidden">
            {VIVA_QA.map((item, idx) => {
              const isOpen = openQaIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenQaIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-medium text-slate-900">{item.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
