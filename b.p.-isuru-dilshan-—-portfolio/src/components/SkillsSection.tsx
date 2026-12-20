import { useState } from 'react';
import { Language, SKILL_CARDS, UI_COPY } from '../data/portfolio';

interface SkillsSectionProps {
  lang: Language;
}

type SkillFilter = 'all' | 'hardware' | 'software' | 'media';

function renderDescription(text: string, codeToken?: string) {
  if (!codeToken || !text.includes(codeToken)) {
    return text;
  }
  const [before, after] = text.split(codeToken);
  return (
    <>
      {before}
      <code className="font-mono text-[0.85em] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#0B1120] text-sky-700 dark:text-sky-300">
        {codeToken}
      </code>
      {after}
    </>
  );
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const copy = UI_COPY[lang].skills;

  const visibleCards =
    filter === 'all'
      ? SKILL_CARDS
      : SKILL_CARDS.filter((card) => card.category === filter);

  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
            {copy.sectionKicker}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {copy.sectionTitle}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label={copy.sectionTitle}
          className="no-print inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] bg-slate-100 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800 self-start md:self-auto"
        >
          {(
            [
              { id: 'all', label: copy.filterAll },
              { id: 'hardware', label: copy.filterHardware },
              { id: 'software', label: copy.filterSoftware },
              { id: 'media', label: copy.filterMedia },
            ] as const
          ).map((option) => {
            const isActive = filter === option.id;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setFilter(option.id)}
                className={`min-h-[34px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-amber-300'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {visibleCards.map((card) => (
          <article
            key={card.id}
            className={`print-flat relative overflow-hidden flex flex-col rounded-2xl border border-slate-900/10 dark:border-slate-800/90 border-t-[3px] ${card.accentClass} bg-white dark:bg-[#162033] p-6 transition-colors hover:border-slate-300 dark:hover:border-slate-700`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                {card.title}
              </h3>
              <span className="shrink-0 text-[11px] font-bold tracking-[0.05em] uppercase px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#0B1120] text-slate-600 dark:text-slate-400 border border-slate-900/10 dark:border-slate-800 whitespace-nowrap">
                {card.badge}
              </span>
            </div>

            <p className="mt-2.5 text-[0.92rem] leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
              {renderDescription(card.description[lang], card.codeToken)}
            </p>

            {/* Unboxed typographic separator line — zero pill clutter */}
            <p className="mt-5 pt-4 border-t border-slate-900/10 dark:border-slate-800/80 text-xs font-medium text-slate-700 dark:text-slate-300">
              {card.items.map((item, idx) => (
                <span key={item}>
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-1.5 text-amber-600/70 dark:text-amber-400/70"
                    >
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
