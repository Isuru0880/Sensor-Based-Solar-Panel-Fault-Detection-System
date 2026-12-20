import { useState } from 'react';
import { Check, Copy, Linkedin, Mail, Phone } from 'lucide-react';
import { Language, PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { RecruiterActions } from './RecruiterActions';

interface AboutContactCardProps {
  lang: Language;
  onNotify?: () => void;
}

export function AboutContactCard({ lang, onNotify }: AboutContactCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify?.();
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#162033] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <ResilientImage
          src={PROFILE.avatar}
          alt={PROFILE.avatarAlt}
          fallbackTitle={PROFILE.name}
          loading="lazy"
          className="w-20 h-20 rounded-2xl object-cover object-top ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
        />
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">{PROFILE.name}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {lang === 'si'
              ? 'Power Electronics, Embedded Systems සහ PV Diagnostics'
              : 'Power Electronics, Embedded Systems & PV Diagnostics'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {PROFILE.degree} · {PROFILE.university} · {PROFILE.location}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 no-print shrink-0">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-amber-500 transition-colors cursor-pointer"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
          ) : (
            <Copy className="w-4 h-4" aria-hidden="true" />
          )}
          {copied ? 'Copied' : PROFILE.email}
        </button>

        <a
          href={PROFILE.phoneHref}
          aria-label={`Call ${PROFILE.phoneDisplay}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-amber-500 tabular-nums transition-colors"
        >
          <Phone className="w-4 h-4 text-amber-500" aria-hidden="true" />
          <span>{PROFILE.phoneDisplay}</span>
        </a>

        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold transition-colors"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          Email
        </a>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="p-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
        >
          <Linkedin className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
      </div>

      <div className="no-print pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {lang === 'si' ? 'Recruiter Quick Actions' : 'Recruiter Quick Actions'}
        </p>
        <RecruiterActions lang={lang} onNotify={onNotify} />
      </div>
    </div>
  );
}
