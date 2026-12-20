import { useState } from 'react';
import { ArrowDownRight, Check, Copy, ZoomIn } from 'lucide-react';
import { Language, PROFILE, ThemeMode, UI_COPY } from '../data/portfolio';
import { HeroProfile } from './HeroProfile';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  lang: Language;
  theme: ThemeMode;
  onLangChange: (lang: Language) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onZoomImage?: (payload: { src: string; alt: string; title: string; caption?: string }) => void;
  onNotify?: () => void;
  onPrint?: () => void;
}

export function Hero({ lang, theme, onLangChange, onThemeChange, onZoomImage, onNotify, onPrint }: HeroProps) {
  const [copiedCsv, setCopiedCsv] = useState(false);
  const copy = UI_COPY[lang];

  const handleCopyCsv = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.csvHeader);
      setCopiedCsv(true);
      onNotify?.();
      setTimeout(() => setCopiedCsv(false), 1800);
    } catch {
      setCopiedCsv(false);
    }
  };

  return (
    <section
      id="top"
      className="max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-6 sm:pt-10 sm:pb-8"
    >
      <HeroProfile
        lang={lang}
        onPrint={() => (onPrint ? onPrint() : window.print())}
        onNotify={onNotify}
        onZoomAvatar={() =>
          onZoomImage?.({
            src: PROFILE.avatar,
            alt: PROFILE.avatarAlt,
            title: PROFILE.name,
            caption: `${PROFILE.degree} · ${PROFILE.university}`,
          })
        }
      />

      {/* Clean 1-item Hero Media */}
      <button
        type="button"
        onClick={() =>
          onZoomImage?.({
            src: PROFILE.heroImage,
            alt: PROFILE.heroImageAlt,
            title: 'Solar Panel Fault Detection Demo',
            caption: PROFILE.heroImageAlt,
          })
        }
        aria-label="Zoom solar panel fault detection demo photo"
        className="group relative mt-6 aspect-video w-full overflow-hidden rounded-2xl bg-slate-950 ring-1 ring-slate-200 dark:ring-slate-800 cursor-zoom-in block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
      >
        <ResilientImage
          src={PROFILE.heroImage}
          alt={PROFILE.heroImageAlt}
          fallbackTitle="Solar Panel Fault Detection Demo"
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.015]"
        />
        <span
          aria-hidden="true"
          className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/80 text-white text-xs font-medium backdrop-blur-sm"
        >
          <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
          Zoom Rig
        </span>
      </button>

      {/* Framed profile snapshot grid directly below hero split */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {copy.summary.map((item) => (
          <div
            key={item.label}
            className="print-flat flex flex-col gap-0.5 px-3.5 py-3 rounded-xl bg-white/90 dark:bg-slate-900/75 border border-slate-900/10 dark:border-slate-800/90 backdrop-blur-sm"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
              {item.label}
            </span>
            <span className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 tabular-nums break-all">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Compact 3-column flagship KPI strip */}
      <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {copy.hero.kpiItems.map((kpi) => (
          <div
            key={kpi.value}
            className="print-flat px-3 py-2.5 rounded-xl bg-amber-500/10 dark:bg-amber-500/12 border border-amber-600/20 dark:border-amber-400/25 text-center"
          >
            <strong className="block text-sm sm:text-base font-bold text-amber-700 dark:text-amber-300 tabular-nums">
              {kpi.value}
            </strong>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {kpi.label}
            </span>
          </div>
        ))}
      </div>

      {/* Quick Telemetry Strip — unboxed typographic separators + direct actions */}
      <div className="no-print mt-2.5 px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-900/10 dark:border-slate-800/80 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 tabular-nums">
          {copy.hero.telemetryItems.map((item, idx) => (
            <span key={item}>
              {idx > 0 && (
                <span aria-hidden="true" className="mx-2 text-amber-600/70 dark:text-amber-400/70">
                  ·
                </span>
              )}
              <span>{item}</span>
            </span>
          ))}
        </p>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopyCsv}
            className="inline-flex items-center gap-1.5 min-h-[34px] px-3 text-xs font-medium rounded-lg border border-slate-900/12 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-600 hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            {copiedCsv ? (
              <>
                <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                {copy.project.copiedHeader}
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.hero.copyCsvCta}
              </>
            )}
          </button>

          <a
            href="#mini-projects"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-sm"
          >
            {copy.hero.miniJumpCta}
            <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
