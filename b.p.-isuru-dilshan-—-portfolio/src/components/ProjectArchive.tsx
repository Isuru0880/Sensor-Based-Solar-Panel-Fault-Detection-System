import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { Language } from '../data/portfolio';
import {
  BUILD_LOGS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SKILL_GROUPS,
} from '../data/projects';
import { ResilientImage } from './ResilientImage';

interface ProjectArchiveProps {
  lang: Language;
}

const CATEGORY_OPTIONS: { id: ProjectCategory; label: Record<Language, string> }[] = [
  { id: 'ALL', label: { en: 'All', si: 'සියල්ල' } },
  { id: 'EMBEDDED_IOT', label: { en: 'Embedded & IoT', si: 'Embedded & IoT' } },
  { id: 'POWER_ELECTRONICS', label: { en: 'Power Electronics', si: 'Power Electronics' } },
  { id: 'PCB_HARDWARE', label: { en: 'PCB & Hardware', si: 'PCB & Hardware' } },
  { id: 'SOFTWARE_TOOLS', label: { en: 'Software Tools', si: 'Software Tools' } },
];

const STATUS_DOT: Record<ProjectItem['status'], string> = {
  Completed: 'bg-emerald-500',
  'In Progress': 'bg-amber-500',
  'Bench Test': 'bg-sky-500',
};

export function ProjectArchive({ lang }: ProjectArchiveProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('ALL');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const categoryMatch = activeCategory === 'ALL' || project.category === activeCategory;
      const skillMatch = !activeSkill || project.stack.includes(activeSkill);
      return categoryMatch && skillMatch;
    });
  }, [activeCategory, activeSkill]);

  const toggleSkill = (skill: string) => {
    setActiveSkill((prev) => (prev === skill ? null : skill));
  };

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">
            {lang === 'si' ? 'ව්‍යාපෘති සංරක්ෂිතය' : 'Project Archive'}
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {lang === 'si' ? 'Engineering Builds & Studies' : 'Engineering Builds & Studies'}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {lang === 'si'
              ? 'Category හෝ skill අනුව filter කර, ඕනෑම ව්‍යාපෘතියක් මත click කර case study විස්තර බලන්න.'
              : 'Filter by discipline or stack skill, and click any build to inspect outcome and lessons learned.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="no-print inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] bg-slate-100 dark:bg-[#0B1120] border border-slate-900/10 dark:border-slate-800 self-start md:self-auto"
        >
          {CATEGORY_OPTIONS.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(option.id)}
                className={`min-h-[34px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-amber-300'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {option.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive skill highlighter bar */}
      <div className="no-print rounded-2xl border border-slate-900/10 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Layers className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            {lang === 'si' ? 'Skill අනුව highlight කරන්න' : 'Highlight by Stack Skill'}
          </span>
          {activeSkill && (
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
            >
              {lang === 'si' ? 'Clear filter' : 'Clear filter'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.group} className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {group.group}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => {
                  const isSelected = activeSkill === skill;
                  const usedInArchive = PROJECTS.some((p) => p.stack.includes(skill));
                  return (
                    <button
                      key={skill}
                      type="button"
                      disabled={!usedInArchive}
                      aria-pressed={isSelected}
                      onClick={() => toggleSkill(skill)}
                      className={`px-2 py-0.5 rounded-md text-xs font-medium border transition-colors ${
                        !usedInArchive
                          ? 'opacity-45 cursor-default border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                          : isSelected
                            ? 'cursor-pointer border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                            : 'cursor-pointer border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] text-slate-700 dark:text-slate-300 hover:border-amber-500/60'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filtered Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#162033] p-8 text-center text-sm text-slate-600 dark:text-slate-300">
          {lang === 'si'
            ? 'තෝරාගත් filters වලට ගැළපෙන ව්‍යාපෘති නොමැත.'
            : 'No archived builds match the active category and skill filter.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="print-flat h-full flex flex-col rounded-2xl border border-slate-900/10 dark:border-slate-800/90 bg-white dark:bg-[#162033] overflow-hidden transition-colors hover:border-amber-500/50"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group relative block w-full aspect-video overflow-hidden bg-slate-950 ring-1 ring-slate-200 dark:ring-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-inset"
                aria-label={`${project.title} — ${lang === 'si' ? 'විස්තර බලන්න' : 'Open case study'}`}
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </button>

              <div className="flex-1 flex flex-col p-6">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-mono text-sky-700 dark:text-sky-400">
                    {project.category.replace('_', ' ')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
                    <span
                      className={`w-2 h-2 rounded-full ${STATUS_DOT[project.status]}`}
                      aria-hidden="true"
                    />
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                  {project.summary[lang]}
                </p>

                <p className="mt-4 pt-3 border-t border-slate-900/10 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-400">
                  {project.stack.map((tech, idx) => (
                    <span key={tech}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="mx-1.5 text-amber-600/70 dark:text-amber-400/70">
                          ·
                        </span>
                      )}
                      <span
                        className={
                          activeSkill === tech
                            ? 'font-bold text-amber-700 dark:text-amber-300'
                            : 'font-medium'
                        }
                      >
                        {tech}
                      </span>
                    </span>
                  ))}
                </p>

                <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                  >
                    {lang === 'si' ? 'Case Study බලන්න' : 'Open Case Study'}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  {project.demoAnchor && (
                    <a
                      href={project.demoAnchor}
                      className="text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-300 hover:underline underline-offset-4"
                    >
                      {lang === 'si' ? 'Jump to section' : 'Jump to section'}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Compact Build Log */}
      <div id="logs" className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          {lang === 'si' ? 'Recent Build Log' : 'Recent Build Log'}
        </p>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-900/10 dark:border-slate-800 bg-white dark:bg-[#162033] overflow-hidden">
          {BUILD_LOGS.map((entry) => (
            <div
              key={entry.id}
              className="px-4 py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6 text-xs sm:text-sm"
            >
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {entry.date}
                </span>
                <span className="font-semibold text-amber-700 dark:text-amber-300">
                  {entry.project}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 flex-1">{entry.note[lang]}</p>
              <span className="font-mono text-[11px] uppercase tracking-wider text-sky-700 dark:text-sky-400 shrink-0">
                {entry.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Slide-Over Drawer */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex justify-end"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg h-full bg-white dark:bg-[#0B1120] border-l border-slate-200 dark:border-slate-800 overflow-y-auto p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-sky-700 dark:text-sky-400">
                  {selectedProject.category.replace('_', ' ')} · {selectedProject.status}
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study drawer"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-500 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden bg-[#070c18] border border-slate-200 dark:border-slate-800 aspect-[16/10]">
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-sm leading-relaxed">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {lang === 'si' ? 'සාරාංශය' : 'Summary'}
                </h4>
                <p className="text-slate-700 dark:text-slate-200">{selectedProject.summary[lang]}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {lang === 'si' ? 'ප්‍රතිඵලය' : 'Outcome'}
                </h4>
                <p className="text-slate-700 dark:text-slate-200">{selectedProject.outcome[lang]}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {lang === 'si' ? 'ඉගෙන ගත් දේ' : 'Lessons Learned'}
                </h4>
                <p className="text-slate-700 dark:text-slate-200">
                  {selectedProject.lessonsLearned[lang]}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {selectedProject.demoAnchor && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <a
                  href={selectedProject.demoAnchor}
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-sm font-semibold transition-colors"
                >
                  {lang === 'si' ? 'Jump to Live Section' : 'Jump to Live Section'}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
