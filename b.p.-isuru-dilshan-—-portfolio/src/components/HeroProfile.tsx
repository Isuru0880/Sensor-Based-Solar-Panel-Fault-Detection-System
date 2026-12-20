import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Linkedin, Phone } from 'lucide-react';
import { Language, PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroProfileProps {
  lang: Language;
  onPrint: () => void;
  onNotify?: () => void;
  onZoomAvatar?: () => void;
}

const COPY = {
  en: {
    track: 'Electrical & Electronic Technology',
    place: 'Rajarata University of Sri Lanka · Mihintale, Sri Lanka',
    bio: 'BET technology undergraduate focused on solar PV design, embedded hardware debugging, PCB fundamentals, and Python-based photovoltaic fault classification.',
    viewProject: 'View Solar Project',
    printCv: 'Print / Save CV',
    copyEmail: 'Copy Email',
    copied: 'Copied',
    language: 'Language',
    theme: 'Theme',
  },
  si: {
    track: 'විදුලි හා ඉලෙක්ට්‍රොනික තාක්ෂණය',
    place: 'රජරට විශ්වවිද්‍යාලය · මිහින්තලය, ශ්‍රී ලංකාව',
    bio: 'BET උපාධි අපේක්ෂක — Solar PV fault diagnostics, embedded hardware debugging, PCB fundamentals සහ Python fault classification මත වැඩ කරයි.',
    viewProject: 'Solar Project බලන්න',
    printCv: 'CV මුද්‍රණය / Save',
    copyEmail: 'Email Copy',
    copied: 'Copy වුණා',
    language: 'භාෂාව',
    theme: 'තේමාව',
  },
} as const;

export function HeroProfile({
  lang,
  onPrint,
  onNotify,
  onZoomAvatar,
}: HeroProfileProps) {
  const [copied, setCopied] = useState(false);
  const t = COPY[lang];

  const handleCopyEmail = async () => {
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
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-amber-50/50 dark:bg-[#131D31] p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-6">
        <button
          type="button"
          onClick={onZoomAvatar}
          aria-label={`Zoom portrait of ${PROFILE.name}`}
          className="group w-24 h-24 rounded-2xl overflow-hidden shrink-0 ring-1 ring-slate-200 dark:ring-slate-700 bg-slate-200 dark:bg-slate-800 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <ResilientImage
            src={PROFILE.avatar}
            alt={PROFILE.avatarAlt}
            fallbackTitle={PROFILE.name}
            className="w-24 h-24 rounded-2xl object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        </button>

        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" aria-hidden="true" />
              {t.track}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 font-mono">
              {PROFILE.degree}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            {PROFILE.name}
          </h1>

          <p className="text-sm text-slate-600 dark:text-slate-300">{t.place}</p>
        </div>
      </div>

      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-3xl leading-relaxed">
        {t.bio}
      </p>

      <div className="flex flex-wrap items-center gap-3 no-print">
        <a
          href="#projects"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors"
        >
          <span>{t.viewProject}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-amber-500 text-sm font-semibold transition-colors cursor-pointer"
        >
          <FileDown className="w-4 h-4" aria-hidden="true" />
          <span>{t.printCv}</span>
        </button>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-amber-500 text-sm font-semibold transition-colors cursor-pointer"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
          ) : (
            <Copy className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{copied ? t.copied : t.copyEmail}</span>
        </button>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400 text-sm font-semibold transition-colors"
        >
          <Linkedin className="w-4 h-4" aria-hidden="true" />
          <span>LinkedIn</span>
        </a>

        <a
          href={PROFILE.phoneHref}
          aria-label={`Call ${PROFILE.phoneDisplay}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-amber-500 text-sm font-semibold tabular-nums transition-colors"
        >
          <Phone className="w-4 h-4 text-amber-500" aria-hidden="true" />
          <span>{PROFILE.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
