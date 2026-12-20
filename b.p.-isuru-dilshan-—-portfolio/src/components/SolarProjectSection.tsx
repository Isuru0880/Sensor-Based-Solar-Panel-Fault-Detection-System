import { useState } from 'react';
import { Check, Copy, Maximize2, ZoomIn } from 'lucide-react';
import {
  BUS_NOTES,
  BusNoteItem,
  CASE_STUDY_COPY,
  Language,
  PIPELINE_STAGES,
  PROFILE,
  UI_COPY,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface SolarProjectSectionProps {
  lang: Language;
  onInspectProject: () => void;
  onZoomImage: (payload: { src: string; alt: string; title: string; caption?: string }) => void;
  onNotify?: () => void;
}

export function SolarProjectSection({
  lang,
  onInspectProject,
  onZoomImage,
  onNotify,
}: SolarProjectSectionProps) {
  const [activeStageId, setActiveStageId] = useState<'arch' | 'safety' | 'ml' | 'limits'>('arch');
  const [activePhoto, setActivePhoto] = useState<'rig' | 'outdoor'>('rig');
  const [activeBusId, setActiveBusId] = useState<BusNoteItem['id']>('ina219');
  const [copiedHeader, setCopiedHeader] = useState(false);

  const copy = UI_COPY[lang].project;
  const caseStudy = CASE_STUDY_COPY[lang];
  const activeStage =
    PIPELINE_STAGES.find((stage) => stage.id === activeStageId) ?? PIPELINE_STAGES[0];
  const activeBus = BUS_NOTES.find((item) => item.id === activeBusId) ?? BUS_NOTES[0];

  const currentImage =
    activePhoto === 'outdoor'
      ? {
          src: PROFILE.projectOutdoorImage,
          alt: PROFILE.projectOutdoorImageAlt,
          title: `${copy.title} — ${copy.outdoorTab}`,
          fit: 'object-cover',
        }
      : {
          src: PROFILE.projectBenchImage,
          alt: PROFILE.projectBenchImageAlt,
          title: 'Full Bench Test Rig',
          fit: 'object-contain',
        };

  const handleCopyHeader = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.csvHeader);
      setCopiedHeader(true);
      onNotify?.();
      setTimeout(() => setCopiedHeader(false), 1800);
    } catch {
      setCopiedHeader(false);
    }
  };

  return (
    <section
      id="project"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-6 mb-10">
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

        <div className="no-print flex flex-wrap items-center gap-2.5 self-start shrink-0 pt-1">
          <div
            role="group"
            aria-label={lang === 'si' ? 'ව්‍යාපෘති ඡායාරූප' : 'Project photos'}
            className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-slate-100 dark:bg-[#070c18] border border-slate-900/10 dark:border-slate-800"
          >
            <button
              type="button"
              onClick={() => setActivePhoto('rig')}
              aria-pressed={activePhoto === 'rig'}
              className={`min-h-[34px] px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                activePhoto === 'rig'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-amber-300'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {copy.rigTab}
            </button>
            <button
              type="button"
              onClick={() => setActivePhoto('outdoor')}
              aria-pressed={activePhoto === 'outdoor'}
              className={`min-h-[34px] px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                activePhoto === 'outdoor'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-amber-300'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {copy.outdoorTab}
            </button>
          </div>

          <button
            type="button"
            onClick={onInspectProject}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-medium rounded-[10px] bg-white dark:bg-slate-900/80 border border-slate-900/10 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-amber-600 hover:text-amber-700 dark:hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            <Maximize2 className="w-4 h-4" aria-hidden="true" />
            {copy.inspectBtn}
          </button>
        </div>
      </div>

      {/* Case Study Summary Strip */}
      <div className="mb-8 rounded-2xl border border-slate-900/10 dark:border-slate-800/90 bg-white/90 dark:bg-[#162033] p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-3.5">
          {caseStudy.heading}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
          <div className="space-y-1">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {caseStudy.labels.problem}
            </h3>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              {caseStudy.problem}
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {caseStudy.labels.hardware}
            </h3>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              {caseStudy.hardware}
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {caseStudy.labels.outcome}
            </h3>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              {caseStudy.outcome}
            </p>
          </div>
          <div className="space-y-1 sm:border-l sm:border-amber-500/30 sm:pl-4">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              {caseStudy.labels.debugNote}
            </h3>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              {caseStudy.debugNote}
            </p>
          </div>
        </div>
      </div>

      {/* Single elevated showcase container */}
      <article className="print-flat rounded-2xl border border-slate-900/10 dark:border-slate-800/90 bg-white/90 dark:bg-slate-900/75 backdrop-blur-sm overflow-hidden">
        {/* Clickable wide media banner opening zoom lightbox */}
        <button
          type="button"
          onClick={() =>
            onZoomImage({
              src: currentImage.src,
              alt: currentImage.alt,
              title: currentImage.title,
              caption: copy.description,
            })
          }
          aria-label={copy.zoomBtn}
          className="group relative block w-full h-[300px] sm:h-[400px] lg:h-[440px] overflow-hidden bg-[#070c18] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-inset"
        >
          <ResilientImage
            src={currentImage.src}
            alt={currentImage.alt}
            fallbackTitle={copy.title}
            className={`w-full h-full ${currentImage.fit} transition-transform duration-300 ease-out group-hover:scale-[1.015]`}
          />
          <span
            aria-hidden="true"
            className="no-print absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/70 text-white text-xs font-medium backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity"
          >
            <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
            {copy.zoomBtn}
          </span>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent px-6 pb-5 pt-16 text-left">
            <p className="text-xs sm:text-sm text-sky-300 font-medium">
              {copy.stageLabel}
              <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
              <span className="text-slate-200">
                ESP32 · INA219 · BH1750 · DS18B20 · Python / pyserial
              </span>
            </p>
            <h3 className="mt-1 text-xl sm:text-2xl font-semibold text-white">
              {copy.title}
            </h3>
          </div>
        </button>

        <div className="p-6 sm:p-8 space-y-10">
          {/* Overview prose + fault classes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                {copy.description}
              </p>

              {/* CSV schema bar with inline copy action */}
              <div className="mt-6 pt-6 border-t border-slate-900/10 dark:border-slate-800/80">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2.5">
                  {copy.sampleLabel}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0B1120] dark:bg-[#050913] px-4 py-3 text-sky-300">
                  <code className="text-xs sm:text-sm font-mono tabular-nums break-all">
                    {PROFILE.csvHeader}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyHeader}
                    className="no-print inline-flex items-center gap-1.5 min-h-[32px] px-3 text-xs font-medium rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:border-amber-400 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  >
                    {copiedHeader ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                        {copy.copiedHeader}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        {copy.copyHeader}
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {copy.sampleNote}
                </p>
              </div>
            </div>

            {/* Target fault class rows with clean hairline framing */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                {copy.faultClassesLabel}
              </p>
              <dl className="space-y-2.5">
                {copy.faultClasses.map((fault) => (
                  <div
                    key={fault.name}
                    className="print-flat flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 px-4 py-3 rounded-[10px] bg-slate-50 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800"
                  >
                    <dt className="text-sm font-semibold text-amber-600 dark:text-amber-300 whitespace-nowrap">
                      {fault.name}
                    </dt>
                    <dd className="text-sm text-slate-600 dark:text-slate-300">
                      {fault.desc}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Interactive 4-Card Bus & Pinout Explorer */}
          <div className="pt-8 border-t border-slate-900/10 dark:border-slate-800/80">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
              {copy.busHeading}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {BUS_NOTES.map((node) => {
                const isActive = node.id === activeBusId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveBusId(node.id)}
                    className={`text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                      isActive
                        ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-500/80 dark:border-amber-400/70'
                        : 'bg-slate-50 dark:bg-[#0B1120] border-slate-900/10 dark:border-slate-800 hover:border-amber-500/50'
                    }`}
                  >
                    <p
                      className={`text-sm font-mono font-semibold tabular-nums ${
                        isActive
                          ? 'text-amber-700 dark:text-amber-300'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {node.tag}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {node.bus}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800">
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                <strong className="font-mono text-amber-700 dark:text-amber-300 mr-2">
                  {activeBus.tag}:
                </strong>
                {activeBus.detail[lang]}
              </p>
            </div>
          </div>

          {/* 4 Interactive engineering tabs */}
          <div className="pt-8 border-t border-slate-900/10 dark:border-slate-800/80">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.stagesHeading}
              </p>
              <div
                role="tablist"
                aria-label={copy.stagesHeading}
                className="no-print inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] bg-slate-100 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800"
              >
                {PIPELINE_STAGES.map((stage) => {
                  const isActive = stage.id === activeStageId;
                  return (
                    <button
                      key={stage.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveStageId(stage.id)}
                      className={`min-h-[36px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-amber-300'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {stage.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div role="tabpanel" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5">
                <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {activeStage.title[lang]}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeStage.description[lang]}
                </p>
              </div>
              <dl className="lg:col-span-7 divide-y divide-slate-200 dark:divide-slate-800/80 overflow-x-hidden">
                {activeStage.items.map((item) => (
                  <div
                    key={item.key}
                    className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline"
                  >
                    <dt className="text-sm font-mono font-semibold text-sky-700 dark:text-sky-300 tabular-nums">
                      {item.key}
                    </dt>
                    <dd className="text-sm text-slate-600 dark:text-slate-300 min-w-0 break-words leading-relaxed">
                      {item.role[lang]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Clean inline SVG System Architecture Diagram */}
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800/80">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-4">
              {copy.diagramTitle}
            </p>
            <div className="overflow-x-auto pb-2">
              <svg
                viewBox="0 0 880 170"
                className="w-full min-w-[640px] h-auto text-slate-800 dark:text-slate-200"
                role="img"
                aria-label="Solar panel fault detection architecture from INA219, BH1750, and DS18B20 sensors through ESP32 to validated CSV logging and Python Random Forest / XGBoost classification"
              >
                <rect x="8" y="12" width="176" height="40" rx="8" className="fill-slate-100 dark:fill-[#0B1120] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
                <text x="96" y="30" textAnchor="middle" className="fill-current text-[12px] font-semibold">INA219</text>
                <text x="96" y="45" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">I2C · 32V / 1A cal</text>

                <rect x="8" y="65" width="176" height="40" rx="8" className="fill-slate-100 dark:fill-[#0B1120] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
                <text x="96" y="83" textAnchor="middle" className="fill-current text-[12px] font-semibold">BH1750</text>
                <text x="96" y="98" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">I2C · MTreg tuning</text>

                <rect x="8" y="118" width="176" height="40" rx="8" className="fill-slate-100 dark:fill-[#0B1120] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
                <text x="96" y="136" textAnchor="middle" className="fill-current text-[12px] font-semibold">DS18B20</text>
                <text x="96" y="151" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">GPIO4 · 4.7kΩ pull-up</text>

                <path d="M184 32 L232 85 M184 85 L232 85 M184 138 L232 85" className="stroke-amber-500/80" strokeWidth="1.5" fill="none" />

                <rect x="232" y="54" width="138" height="62" rx="8" className="fill-slate-900 dark:fill-amber-500/15 stroke-slate-900 dark:stroke-amber-400/70" strokeWidth="1.25" />
                <text x="301" y="82" textAnchor="middle" className="fill-white dark:fill-amber-300 text-[13px] font-semibold">ESP32</text>
                <text x="301" y="100" textAnchor="middle" className="fill-slate-300 dark:fill-slate-300 text-[10px]">Acquisition Node</text>

                <path d="M370 85 L416 85" className="stroke-amber-500/80" strokeWidth="1.5" fill="none" />
                <polygon points="416,85 408,81 408,89" className="fill-amber-500" />

                <rect x="418" y="54" width="144" height="62" rx="8" className="fill-slate-100 dark:fill-[#0B1120] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
                <text x="490" y="82" textAnchor="middle" className="fill-current text-[12px] font-semibold">pyserial CSV</text>
                <text x="490" y="100" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">8-col validated</text>

                <path d="M562 85 L606 85" className="stroke-sky-400/80" strokeWidth="1.5" fill="none" />
                <polygon points="606,85 598,81 598,89" className="fill-sky-400" />

                <rect x="608" y="54" width="144" height="62" rx="8" className="fill-slate-100 dark:fill-[#0B1120] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
                <text x="680" y="82" textAnchor="middle" className="fill-current text-[12px] font-semibold">Python ML</text>
                <text x="680" y="100" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">RF / XGBoost</text>

                <path d="M752 85 L792 85" className="stroke-sky-400/80" strokeWidth="1.5" fill="none" />
                <polygon points="792,85 784,81 784,89" className="fill-sky-400" />

                <rect x="794" y="26" width="78" height="118" rx="8" className="fill-slate-100 dark:fill-[#0B1120] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
                <text x="833" y="58" textAnchor="middle" className="fill-current text-[11px] font-semibold">Clean</text>
                <line x1="808" y1="70" x2="858" y2="70" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
                <text x="833" y="90" textAnchor="middle" className="fill-current text-[11px] font-semibold">Shade</text>
                <line x1="808" y1="102" x2="858" y2="102" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
                <text x="833" y="122" textAnchor="middle" className="fill-current text-[11px] font-semibold">Dust</text>
              </svg>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
