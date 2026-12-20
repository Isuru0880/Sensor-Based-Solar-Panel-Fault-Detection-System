import { FileText, ZoomIn } from 'lucide-react';
import { Language, PFM_PROJECT } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface MiniProjectsSectionProps {
  lang: Language;
  onZoomImage: (payload: { src: string; alt: string; title: string; caption?: string }) => void;
  onOpenPfmStory: () => void;
}

export function MiniProjectsSection({
  lang,
  onZoomImage,
  onOpenPfmStory,
}: MiniProjectsSectionProps) {
  return (
    <section
      id="mini-projects"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-2xl mb-10">
        <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
          {PFM_PROJECT.sectionKicker[lang]}
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {PFM_PROJECT.sectionTitle[lang]}
        </h2>
        <p className="mt-2.5 text-base text-slate-600 dark:text-slate-400">
          {PFM_PROJECT.sectionLead[lang]}
        </p>
      </div>

      <article className="print-flat rounded-2xl border border-slate-900/10 dark:border-slate-800/90 bg-white dark:bg-[#162033] p-6 sm:p-8">
        {/* Project Header */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 lg:gap-6">
          <div className="max-w-3xl">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {PFM_PROJECT.title[lang]}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm font-medium text-sky-700 dark:text-sky-400">
              {PFM_PROJECT.meta[lang]}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PFM_PROJECT.description[lang]}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3 self-start shrink-0 pt-0.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {PFM_PROJECT.status[lang]}
            </span>

            <button
              type="button"
              onClick={onOpenPfmStory}
              className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-[10px] border border-slate-900/12 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] text-slate-800 dark:text-slate-200 hover:border-amber-600 hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              {PFM_PROJECT.actionLabel[lang]}
            </button>
          </div>
        </div>

        {/* 3-Column Clickable Photo Grid (portrait-safe framing for spec plate & meter dial) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PFM_PROJECT.photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() =>
                onZoomImage({
                  src: photo.src,
                  alt: photo.alt,
                  title: photo.zoomTitle,
                  caption: photo.caption[lang],
                })
              }
              aria-label={`${photo.zoomTitle}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-900/10 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] hover:border-amber-500/70 transition-colors text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
            >
              <div className="relative w-full aspect-[3/4] max-h-[360px] overflow-hidden bg-[#0B1120] flex items-center justify-center">
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.label[lang]}
                  className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
                <span
                  aria-hidden="true"
                  className="no-print absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950/70 text-amber-400 opacity-85 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
                >
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-2 border-t border-slate-900/10 dark:border-slate-800">
                <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                  {photo.label[lang]}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Clean unboxed typographic metadata row */}
        <p className="mt-6 pt-5 border-t border-slate-900/10 dark:border-slate-800/80 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          {PFM_PROJECT.topics.map((topic, idx) => (
            <span key={topic}>
              {idx > 0 && (
                <span aria-hidden="true" className="mx-2 text-amber-600/70 dark:text-amber-400/70">
                  ·
                </span>
              )}
              <span>{topic}</span>
            </span>
          ))}
        </p>
      </article>
    </section>
  );
}
