import { useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import { Language, PROFILE } from '../data/portfolio';

interface RecruiterActionsProps {
  lang: Language;
  onNotify?: () => void;
  onPrint?: () => void;
}

export function RecruiterActions({ lang, onNotify, onPrint }: RecruiterActionsProps) {
  const [copied, setCopied] = useState(false);

  const pitch = `${PROFILE.name} — ${PROFILE.degree} (${PROFILE.track}), ${PROFILE.university} (${PROFILE.location}). Built a ${PROFILE.hardwareBoard} ESP32 solar PV fault telemetry rig (INA219, BH1750, DS18B20, 10W 33ΩJ load) with CSV logging & Python ML classification. Contact: ${PROFILE.email} | ${PROFILE.phoneDisplay}`;

  const handleCopyPitch = async () => {
    try {
      await navigator.clipboard.writeText(pitch);
      setCopied(true);
      onNotify?.();
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 no-print">
      <button
        type="button"
        onClick={handleCopyPitch}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-amber-500 transition-colors cursor-pointer"
      >
        {copied ? (
          <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
        ) : (
          <Copy className="w-4 h-4" aria-hidden="true" />
        )}
        <span>
          {copied
            ? lang === 'si'
              ? 'Copy වුණා'
              : 'Copied'
            : lang === 'si'
              ? 'Summary Copy'
              : 'Copy Summary'}
        </span>
      </button>

      <button
        type="button"
        onClick={() => (onPrint ? onPrint() : window.print())}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-amber-500 transition-colors cursor-pointer"
      >
        <FileText className="w-4 h-4" aria-hidden="true" />
        <span>{lang === 'si' ? 'Save CV PDF' : 'Save CV PDF'}</span>
      </button>
    </div>
  );
}
