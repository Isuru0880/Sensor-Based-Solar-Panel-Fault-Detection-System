import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { BENCH_MEDIA, HARDWARE_SHOTS, Language, UI_COPY } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface MediaShowcaseSectionProps {
  lang: Language;
  onZoomImage: (payload: { src: string; alt: string; title: string; caption?: string }) => void;
}

export function MediaShowcaseSection({ lang, onZoomImage }: MediaShowcaseSectionProps) {
  const visibleShots = HARDWARE_SHOTS.filter(
    (shot) => !['outdoor-rig', 'outdoor-rig-2'].includes(shot.id)
  );
  const [activeShotId, setActiveShotId] = useState(visibleShots[0].id);
  const [videoErr, setVideoErr] = useState<{ walkthrough: boolean; serial: boolean }>({
    walkthrough: false,
    serial: false,
  });

  const activeShot =
    visibleShots.find((shot) => shot.id === activeShotId) ?? visibleShots[0];
  const projectCopy = UI_COPY[lang].project;

  const openActiveZoom = () => {
    onZoomImage({
      src: activeShot.src,
      alt: activeShot.alt,
      title: activeShot.title[lang],
      caption: activeShot.caption[lang],
    });
  };

  return (
    <section
      id="media"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-2xl mb-10">
        <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
          {lang === 'si' ? 'දෘඪාංග සහ Bench Media' : 'Hardware & Bench Media'}
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Hardware &amp; Bench Media
        </h2>
        <p className="mt-2.5 text-base text-slate-600 dark:text-slate-400">
          {lang === 'si'
            ? 'සැබෑ DOT board සැකැස්ම, 10W 33ΩJ load resistor, panel-mounted BH1750, සහ live Serial Monitor වීඩියෝ දර්ශන.'
            : 'Actual DOT board assembly, 10W 33ΩJ load resistor, panel-mounted BH1750, and live Serial Monitor captures.'}
        </p>
      </div>

      {/* 5-Shot Interactive Real Hardware Gallery */}
      <article className="rounded-2xl border border-slate-900/10 dark:border-slate-800/90 bg-white dark:bg-[#162033] p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
          <div className="max-w-xl">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              {activeShot.title[lang]}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activeShot.caption[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={openActiveZoom}
            className="no-print inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-[10px] border border-slate-900/12 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] text-slate-800 dark:text-slate-200 hover:border-amber-600 hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <ZoomIn className="w-4 h-4" aria-hidden="true" />
            {projectCopy.zoomBtn}
          </button>
        </div>

        {/* Main clickable gallery frame */}
        <button
          type="button"
          onClick={openActiveZoom}
          aria-label={`${activeShot.title[lang]} — ${projectCopy.zoomBtn}`}
          className="group relative w-full h-[320px] sm:h-[420px] md:h-[480px] rounded-xl overflow-hidden border border-slate-900/10 dark:border-slate-800 bg-[#0B1120] flex items-center justify-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <ResilientImage
            src={activeShot.src}
            alt={activeShot.alt}
            fallbackTitle={activeShot.title[lang]}
            className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.01]"
          />
          <span
            aria-hidden="true"
            className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/75 text-slate-100 text-xs font-medium opacity-80 group-hover:opacity-100 transition-opacity"
          >
            <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
            {projectCopy.zoomHint}
          </span>
        </button>

        {/* 6-Column clickable thumbnail strip */}
        <div
          role="group"
          aria-label="Hardware thumbnails"
          className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
        >
          {visibleShots.map((shot) => {
            const isActive = shot.id === activeShotId;
            return (
              <button
                key={shot.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveShotId(shot.id)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  isActive
                    ? 'border-amber-600 dark:border-amber-400 ring-2 ring-amber-500/30 bg-amber-50/40 dark:bg-amber-500/10'
                    : 'border-slate-900/10 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1120] hover:border-amber-500/50'
                }`}
              >
                <div className="w-full aspect-[4/3] overflow-hidden bg-[#0B1120]">
                  <ResilientImage
                    src={shot.src}
                    alt={shot.shortLabel}
                    fallbackTitle={shot.shortLabel}
                    className={`w-full h-full object-cover transition-transform duration-200 ${
                      isActive ? 'scale-[1.03]' : 'opacity-85 group-hover:opacity-100 group-hover:scale-[1.03]'
                    }`}
                  />
                </div>
                <span
                  className={`px-2.5 py-2 text-xs font-medium truncate ${
                    isActive
                      ? 'text-amber-700 dark:text-amber-300'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {shot.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </article>

      {/* Two Real Embedded MP4 Capture Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <article className="flex flex-col rounded-2xl border border-slate-900/10 dark:border-slate-800/90 bg-white dark:bg-[#162033] p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Bench Walkthrough (0:11)
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 mb-4">
            {lang === 'si'
              ? 'DOT board සහ fuse holder සිට laptop එක හරහා solar module එක දක්වා.'
              : 'Pan from the DOT board and fuse holder across the laptop to the solar module.'}
          </p>
          <div className="mt-auto rounded-xl overflow-hidden border border-slate-900/10 dark:border-slate-800 bg-black aspect-video flex items-center justify-center">
            {videoErr.walkthrough ? (
              <p className="text-xs text-slate-300 p-4 text-center">
                {lang === 'si' ? 'වීඩියෝව පූරණය කළ නොහැක.' : 'Unable to load walkthrough video.'}
              </p>
            ) : (
              <video
                controls
                preload="metadata"
                playsInline
                poster={BENCH_MEDIA.walkthroughPoster}
                onError={() => setVideoErr((prev) => ({ ...prev, walkthrough: true }))}
                className="w-full h-full object-contain bg-black block"
              >
                <source src={BENCH_MEDIA.walkthroughVideo} type="video/mp4" />
              </video>
            )}
          </div>
        </article>

        <article className="flex flex-col rounded-2xl border border-slate-900/10 dark:border-slate-800/90 bg-white dark:bg-[#162033] p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Serial Monitor Telemetry (0:07)
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 mb-4">
            {lang === 'si'
              ? 'Arduino IDE තුළ clean labels සහිත සජීවී ESP32 CSV output.'
              : 'Live ESP32 CSV output with clean labels in Arduino IDE.'}
          </p>
          <div className="mt-auto rounded-xl overflow-hidden border border-slate-900/10 dark:border-slate-800 bg-black aspect-video flex items-center justify-center">
            {videoErr.serial ? (
              <p className="text-xs text-slate-300 p-4 text-center">
                {lang === 'si' ? 'වීඩියෝව පූරණය කළ නොහැක.' : 'Unable to load serial monitor video.'}
              </p>
            ) : (
              <video
                controls
                preload="metadata"
                playsInline
                poster={BENCH_MEDIA.serialPoster}
                onError={() => setVideoErr((prev) => ({ ...prev, serial: true }))}
                className="w-full h-full object-contain bg-black block"
              >
                <source src={BENCH_MEDIA.serialVideo} type="video/mp4" />
              </video>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
