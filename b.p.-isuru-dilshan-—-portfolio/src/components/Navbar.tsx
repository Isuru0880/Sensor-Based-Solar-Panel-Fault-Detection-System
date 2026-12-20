import { useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { useScrollSpy } from '../hooks/useScrollSpy';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'telemetry', label: 'Telemetry' },
  { id: 'contact', label: 'Contact' },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

interface NavbarProps {
  onPrint: () => void;
}

export function Navbar({ onPrint }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS, 120);

  return (
    <header className="sticky top-0 z-40 no-print backdrop-blur bg-white/90 dark:bg-[#0B1120]/90 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2 font-extrabold tracking-tight text-lg text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-500 rounded-sm"
        >
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_9px_rgba(245,158,11,0.65)]"
          />
          <span>
            {PROFILE.brandPrefix}
            <span className="text-amber-500">.</span>
            {PROFILE.brandSuffix}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? 'page' : undefined}
                className={`py-1 border-b-2 transition whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-500 rounded-sm ${
                  active
                    ? 'border-amber-500 text-slate-950 dark:text-white font-semibold'
                    : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-amber-500'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrint}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-600"
          >
            <FileDown className="w-4 h-4" aria-hidden="true" />
            <span>CV / PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
          >
            {menuOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] px-5 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className={`block py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-amber-600 dark:text-amber-400 font-semibold'
                    : 'text-slate-700 dark:text-slate-200 hover:text-amber-500'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onPrint();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
          >
            <FileDown className="w-4 h-4" aria-hidden="true" />
            <span>CV / PDF</span>
          </button>
        </div>
      )}
    </header>
  );
}
