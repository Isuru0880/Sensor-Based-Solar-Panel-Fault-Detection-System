/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { BackToTopButton } from './components/BackToTopButton';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { DetailModal, ModalTarget } from './components/DetailModal';
import { EvidenceSection } from './components/EvidenceSection';
import { HardwareArchitecture } from './components/HardwareArchitecture';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MediaShowcaseSection } from './components/MediaShowcaseSection';
import { MiniProjectsSection } from './components/MiniProjectsSection';
import { PrintableCV } from './components/PrintableCV';
import { ProjectArchive } from './components/ProjectArchive';
import { SkillsSection } from './components/SkillsSection';
import { SolarProjectSection } from './components/SolarProjectSection';
import { TelemetryExplorer } from './components/TelemetryExplorer';
import { HARDWARE_SHOTS, Language, ThemeMode, UI_COPY } from './data/portfolio';

const LANG_KEY = 'isuru_portfolio_lang_v2';
const THEME_KEY = 'isuru_portfolio_theme_v3';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'si') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [modalTarget, setModalTarget] = useState<ModalTarget>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showCopyToast = useCallback((customMessage?: string) => {
    setToastMessage(customMessage ?? null);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
      toastTimerRef.current = null;
    }, customMessage ? 3200 : 2000);
  }, []);

  const handlePrintCv = useCallback(() => {
    const isInApp = /FBAN|FBAV|Instagram|Line|WhatsApp|LinkedInApp/i.test(navigator.userAgent);
    if (isInApp) {
      showCopyToast(
        lang === 'si'
          ? 'In-app browser print block වෙනවා — Chrome හෝ Safari තුළ open කරන්න'
          : 'In-app browsers may block printing — please open in Chrome or Safari to save the CV PDF'
      );
      return;
    }

    window.requestAnimationFrame(() => {
      try {
        window.print();
      } catch {
        showCopyToast(
          lang === 'si'
            ? 'Print dialogue open කළ නොහැක — browser menu භාවිත කරන්න'
            : 'Could not open print dialog — please use your browser print menu'
        );
      }
    });
  }, [lang, showCopyToast]);

  const openZoom = useCallback(
    (payload: { src: string; alt: string; title: string; caption?: string }) => {
      setModalTarget({ type: 'zoom', ...payload });
    },
    []
  );

  const zoomGallery = HARDWARE_SHOTS.filter((shot) => shot.id !== 'outdoor-rig');
  const activeZoomIndex =
    modalTarget?.type === 'zoom'
      ? zoomGallery.findIndex((shot) => shot.src === modalTarget.src)
      : -1;

  const handlePrevZoom =
    activeZoomIndex >= 0
      ? () => {
          const prev = zoomGallery[(activeZoomIndex - 1 + zoomGallery.length) % zoomGallery.length];
          setModalTarget({
            type: 'zoom',
            src: prev.src,
            alt: prev.alt,
            title: prev.title[lang],
            caption: prev.caption[lang],
          });
        }
      : undefined;

  const handleNextZoom =
    activeZoomIndex >= 0
      ? () => {
          const next = zoomGallery[(activeZoomIndex + 1) % zoomGallery.length];
          setModalTarget({
            type: 'zoom',
            src: next.src,
            alt: next.alt,
            title: next.title[lang],
            caption: next.caption[lang],
          });
        }
      : undefined;

  const footerCopy = UI_COPY[lang].footer;
  const navCopy = UI_COPY[lang].nav;
  const toastText = toastMessage ?? UI_COPY[lang].toastCopied;

  return (
    <>
      <div className="screen-only min-h-screen flex flex-col text-[#0b1324] dark:text-[#f8fafc] transition-colors duration-200">
        {/* Top scroll progress indicator */}
        <div
          aria-hidden="true"
          className="no-print fixed top-0 left-0 w-full h-[3px] z-50 bg-transparent pointer-events-none"
        >
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-sky-400 transition-[width] duration-75 ease-linear"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <Navbar onPrint={handlePrintCv} />

        <main className="flex-1">
          <Hero
            lang={lang}
            theme={theme}
            onLangChange={setLang}
            onThemeChange={setTheme}
            onZoomImage={openZoom}
            onNotify={showCopyToast}
            onPrint={handlePrintCv}
          />

          <SolarProjectSection
            lang={lang}
            onInspectProject={() => setModalTarget({ type: 'project' })}
            onZoomImage={openZoom}
            onNotify={showCopyToast}
          />

          <HardwareArchitecture lang={lang} />

          <TelemetryExplorer lang={lang} onNotify={showCopyToast} />

          <MediaShowcaseSection lang={lang} onZoomImage={openZoom} />

          <MiniProjectsSection
            lang={lang}
            onZoomImage={openZoom}
            onOpenPfmStory={() => setModalTarget({ type: 'pfm' })}
          />

          <ProjectArchive lang={lang} />

          <EvidenceSection
            lang={lang}
            onSelectEvidence={(item) => setModalTarget({ type: 'evidence', item })}
            onNotify={showCopyToast}
          />

          <SkillsSection lang={lang} />

          <CertificationsSection
            lang={lang}
            onSelectCert={(cert) => setModalTarget({ type: 'cert', cert })}
            onNotify={showCopyToast}
          />

          <ContactSection lang={lang} onNotify={showCopyToast} />
        </main>

        <footer className="border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <p className="tabular-nums">
              <span>{footerCopy.rights}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{footerCopy.note}</span>
            </p>

            <div className="no-print flex flex-wrap items-center gap-5">
              <a
                href="#project"
                className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
              >
                {navCopy.project}
              </a>
              <a
                href="#media"
                className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
              >
                {navCopy.media}
              </a>
              <a
                href="#mini-projects"
                className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
              >
                {navCopy.miniProjects}
              </a>
              <a
                href="#skills"
                className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
              >
                {navCopy.skills}
              </a>
              <a
                href="#certifications"
                className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
              >
                {navCopy.certifications}
              </a>
            </div>
          </div>
        </footer>

        <DetailModal
          target={modalTarget}
          lang={lang}
          onClose={() => setModalTarget(null)}
          onPrev={handlePrevZoom}
          onNext={handleNextZoom}
          onNotify={showCopyToast}
        />

        <BackToTopButton />

        {/* Global accessible copy toast */}
        <div
          role="status"
          aria-live="polite"
          className={`no-print fixed bottom-20 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-slate-50 dark:text-slate-900 text-xs sm:text-sm font-medium shadow-xl border border-slate-700/60 dark:border-slate-300 transition-all duration-200 ${
            toastVisible
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <Check className="w-4 h-4 text-amber-400 dark:text-amber-600" aria-hidden="true" />
          <span>{toastText}</span>
        </div>
      </div>

      <PrintableCV />
    </>
  );
}
