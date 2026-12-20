import { useState } from 'react';
import { ArrowDownRight, BarChart3, Check, Copy, FileCode2, Maximize2 } from 'lucide-react';
import {
  EVIDENCE_ITEMS,
  EvidenceItem,
  Language,
  ML_VALIDATION,
  UI_COPY,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface EvidenceSectionProps {
  lang: Language;
  onSelectEvidence: (item: EvidenceItem) => void;
  onNotify?: () => void;
}

export function EvidenceSection({
  lang,
  onSelectEvidence,
  onNotify,
}: EvidenceSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copy = UI_COPY[lang].evidence;

  const handleCopyCode = async (item: EvidenceItem) => {
    if (!item.codeBlock) return;
    try {
      await navigator.clipboard.writeText(item.codeBlock);
      setCopiedId(item.id);
      onNotify?.();
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="evidence"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
            {copy.sectionKicker}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {copy.sectionTitle}
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-400">
            {copy.sectionLead}
          </p>
        </div>

        <a
          href="#certifications"
          className="no-print inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 dark:text-amber-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-sm"
        >
          {copy.viewCertifications}
          <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {EVIDENCE_ITEMS.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <article
              key={item.id}
              className="print-flat h-full flex flex-col rounded-2xl border border-slate-900/10 dark:border-slate-800/90 bg-white dark:bg-[#162033] overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700"
            >
              {item.kind === 'photo' && item.image ? (
                <button
                  type="button"
                  onClick={() => onSelectEvidence(item)}
                  aria-label={`${item.title[lang]} — ${item.actionLabel[lang]}`}
                  className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#0B1120] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-inset"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt ?? item.title[lang]}
                    fallbackTitle={item.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </button>
              ) : (
                <div className="w-full aspect-[4/3] bg-[#0B1120] border-b border-slate-800/80 p-5 flex flex-col justify-between text-slate-200 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-sky-300">
                      {item.kind === 'schema' ? (
                        <FileCode2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <BarChart3 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      {item.kicker[lang]}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 uppercase tracking-wider shrink-0">
                      {item.kind === 'schema' ? 'CSV' : 'ML'}
                    </span>
                  </div>

                  {item.codeBlock && (
                    <pre className="rounded-xl bg-[#070c18] border border-slate-800 p-3.5 overflow-x-auto max-w-full">
                      <code className="block font-mono text-xs leading-relaxed text-sky-300 whitespace-pre tabular-nums">
                        {item.codeBlock}
                      </code>
                    </pre>
                  )}

                  <p className="text-[11px] text-slate-400 font-mono truncate">
                    {item.kind === 'schema'
                      ? 'solar_sessions.csv · 8 columns'
                      : 'GroupShuffleSplit(session_id)'}
                  </p>
                </div>
              )}

              <div className="flex-1 flex flex-col p-6">
                <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  {item.kicker[lang]}
                </p>

                <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectEvidence(item)}
                    className="text-left hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                  >
                    {item.title[lang]}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                  {item.summary[lang]}
                </p>

                <div className="no-print mt-5 pt-4 border-t border-slate-900/10 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectEvidence(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {item.actionLabel[lang]}
                  </button>

                  {item.codeBlock && (
                    <button
                      type="button"
                      onClick={() => handleCopyCode(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                          <span>{copy.copiedAction}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                          <span>{copy.copyAction}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* ML Validation Protocol Summary */}
      <div className="print-flat mt-6 rounded-2xl border border-slate-900/10 dark:border-slate-800/90 bg-white dark:bg-[#162033] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            {lang === 'si' ? 'ML Validation Protocol' : 'ML Validation Protocol'}
          </p>
          <span className="text-xs font-mono text-sky-700 dark:text-sky-400">
            {ML_VALIDATION.splitMethod}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {lang === 'si' ? 'Features' : 'Input Features'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ML_VALIDATION.features.map((feat) => (
                <code
                  key={feat}
                  className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-800 dark:text-sky-300"
                >
                  {feat}
                </code>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {lang === 'si' ? 'Classes' : 'Target Classes'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ML_VALIDATION.classes.map((cls) => (
                <span
                  key={cls}
                  className="px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/25 text-xs font-medium text-amber-800 dark:text-amber-300"
                >
                  {cls}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
          {lang === 'si' ? ML_VALIDATION.notesSi : ML_VALIDATION.notesEn}
        </p>
      </div>
    </section>
  );
}
