import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, ExternalLink, X } from 'lucide-react';
import {
  CertificationItem,
  EvidenceItem,
  Language,
  PFM_PROJECT,
  PROFILE,
  PROJECT_SPECS,
  UI_COPY,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export type ModalTarget =
  | { type: 'project' }
  | { type: 'pfm' }
  | { type: 'cert'; cert: CertificationItem }
  | { type: 'evidence'; item: EvidenceItem }
  | { type: 'zoom'; src: string; alt: string; title: string; caption?: string }
  | null;

interface DetailModalProps {
  target: ModalTarget;
  lang: Language;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onNotify?: () => void;
}

export function DetailModal({
  target,
  lang,
  onClose,
  onPrev,
  onNext,
  onNotify,
}: DetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!target) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [target, onClose, onPrev, onNext]);

  useEffect(() => {
    setCopied(false);
  }, [target]);

  if (!target) return null;

  const modalCopy = UI_COPY[lang].modal;
  const projectCopy = UI_COPY[lang].project;
  const certCopy = UI_COPY[lang].certifications;

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      onNotify?.();
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const kickerLabel =
    target.type === 'project'
      ? modalCopy.projectKicker
      : target.type === 'pfm'
        ? modalCopy.pfmKicker
        : target.type === 'cert'
          ? modalCopy.certKicker
          : target.type === 'zoom'
            ? target.title
            : `${modalCopy.evidenceKicker} · ${target.item.kicker[lang]}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${
          target.type === 'zoom' ? 'max-w-5xl' : 'max-w-3xl'
        } max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-900/10 dark:border-slate-800 bg-white dark:bg-[#162033] text-slate-900 dark:text-slate-100 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#162033]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
            {kickerLabel}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={modalCopy.close}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {target.type === 'zoom' && (
          <div className="bg-[#0B1120]">
            <div className="relative w-full max-h-[75vh] flex items-center justify-center p-2 sm:p-4 bg-[#0B1120]">
              {onPrev && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous image"
                  className="no-print absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/75 text-white hover:bg-amber-500 hover:text-slate-950 border border-slate-700/80 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              )}

              <ResilientImage
                src={target.src}
                alt={target.alt}
                fallbackTitle={target.title}
                className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-lg"
              />

              {onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next image"
                  className="no-print absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/75 text-white hover:bg-amber-500 hover:text-slate-950 border border-slate-700/80 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
            </div>
            {target.caption && (
              <div className="px-6 py-4 bg-white dark:bg-[#162033] border-t border-slate-200 dark:border-slate-800">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {target.caption}
                </p>
              </div>
            )}
          </div>
        )}

        {target.type === 'pfm' && (
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                {PFM_PROJECT.meta[lang]}
              </p>
              <h3 className="mt-1.5 text-2xl font-bold tracking-tight">
                {PFM_PROJECT.modalTitle[lang]}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PFM_PROJECT.description[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800 p-4">
                <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-300 mb-2">
                  {PFM_PROJECT.specsTitle[lang]}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                  {PFM_PROJECT.specs[lang].map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800 p-4">
                <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-300 mb-2">
                  {PFM_PROJECT.leadershipTitle[lang]}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                  {PFM_PROJECT.leadership[lang].map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800 p-4">
                <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-300 mb-2">
                  {PFM_PROJECT.safetyTitle[lang]}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                  {PFM_PROJECT.safety[lang].map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {target.type === 'project' && (
          <div>
            <div className="w-full aspect-[16/9] max-h-[340px] overflow-hidden bg-slate-200 dark:bg-slate-900">
              <ResilientImage
                src={PROFILE.projectOutdoorImage}
                alt={PROFILE.projectOutdoorImageAlt}
                fallbackTitle={projectCopy.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {projectCopy.stageLabel} · ESP32 · INA219 · BH1750 · DS18B20 · Python / pyserial
                </p>
                <h3 className="mt-1.5 text-2xl font-bold tracking-tight">
                  {projectCopy.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {projectCopy.description}
                </p>
              </div>

              {/* Structured 3-column Specification & BOM grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800 p-4">
                  <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-300 mb-2">
                    {modalCopy.bomTitle}
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                    {PROJECT_SPECS.bom[lang].map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800 p-4">
                  <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-300 mb-2">
                    {modalCopy.checksTitle}
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                    {PROJECT_SPECS.checks[lang].map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800 p-4">
                  <h4 className="text-sm font-semibold text-amber-600 dark:text-amber-300 mb-2">
                    {modalCopy.lessonsTitle}
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-4">
                    {PROJECT_SPECS.lessons[lang].map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0B1120] dark:bg-[#050913] px-4 py-3 text-sky-300">
                  <code className="text-xs sm:text-sm font-mono tabular-nums break-all">
                    {PROFILE.csvHeader}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.csvHeader)}
                    className="inline-flex items-center gap-1.5 min-h-[32px] px-3 text-xs font-medium rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:border-amber-400 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-amber-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? projectCopy.copiedHeader : projectCopy.copyHeader}
                  </button>
                </div>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {projectCopy.sampleNote}
                </p>
              </div>
            </div>
          </div>
        )}

        {target.type === 'evidence' && (
          <div>
            {target.item.image && (
              <div className="w-full aspect-[16/9] max-h-[380px] overflow-hidden bg-slate-200 dark:bg-slate-900">
                <ResilientImage
                  src={target.item.image}
                  alt={target.item.imageAlt || target.item.title[lang]}
                  fallbackTitle={target.item.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="text-2xl font-bold tracking-tight">
                  {target.item.title[lang]}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {target.item.summary[lang]}
                </p>
              </div>

              {target.item.codeBlock && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0B1120] dark:bg-[#050913] px-4 py-3 text-sky-300">
                  <code className="text-xs sm:text-sm font-mono tabular-nums break-all">
                    {target.item.codeBlock}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(target.item.codeBlock ?? '')}
                    className="inline-flex items-center gap-1.5 min-h-[32px] px-3 text-xs font-medium rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:border-amber-400 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-amber-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? UI_COPY[lang].evidence.copiedAction : UI_COPY[lang].evidence.copyAction}
                  </button>
                </div>
              )}

              <ul className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                {target.item.details[lang].map((line) => (
                  <li key={line} className="leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {target.type === 'cert' && (
          <div>
            <div className="w-full aspect-[16/9] max-h-[340px] overflow-hidden bg-slate-200 dark:bg-slate-900">
              <ResilientImage
                src={target.cert.image}
                alt={target.cert.imageAlt}
                fallbackTitle={target.cert.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {target.cert.issuer} · {target.cert.date}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">
                  {target.cert.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {target.cert.summary[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                  {certCopy.highlightsTitle}
                </h4>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                  {target.cert.highlights[lang].map((line) => (
                    <li key={line} className="leading-relaxed">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              {(target.cert.code || target.cert.verifyUrl) && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-4">
                  {target.cert.code && (
                    <button
                      type="button"
                      onClick={() => handleCopy(target.cert.code ?? '')}
                      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-amber-600 transition-colors cursor-pointer tabular-nums"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          {certCopy.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          {certCopy.credentialLabel}: {target.cert.code}
                        </>
                      )}
                    </button>
                  )}

                  {target.cert.verifyUrl && (
                    <a
                      href={target.cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-500 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      {certCopy.verifyAction}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
