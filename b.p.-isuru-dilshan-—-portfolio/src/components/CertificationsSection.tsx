import { useState } from 'react';
import { Award, Check, Copy, ExternalLink } from 'lucide-react';
import {
  CERTIFICATIONS,
  CertificationItem,
  Language,
  UI_COPY,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface CertificationsSectionProps {
  lang: Language;
  onSelectCert: (cert: CertificationItem) => void;
  onNotify?: () => void;
}

export function CertificationsSection({
  lang,
  onSelectCert,
  onNotify,
}: CertificationsSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copy = UI_COPY[lang].certifications;

  const handleCopyCode = async (cert: CertificationItem) => {
    if (!cert.code) return;
    try {
      await navigator.clipboard.writeText(cert.code);
      setCopiedId(cert.id);
      onNotify?.();
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="certifications"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-2xl mb-10">
        <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
          {copy.sectionKicker}
        </p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          {copy.sectionTitle}
        </h2>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          {copy.sectionLead}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {CERTIFICATIONS.map((cert) => (
          <article
            key={cert.id}
            className="print-flat flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#162033] overflow-hidden transition-colors hover:border-slate-300 dark:hover:border-slate-700"
          >
            <button
              type="button"
              onClick={() => onSelectCert(cert)}
              className="group block w-full aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-inset"
              aria-label={`${cert.title} — ${copy.viewDetails}`}
            >
              <ResilientImage
                src={cert.image}
                alt={cert.imageAlt}
                fallbackTitle={cert.title}
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </button>

            <div className="flex-1 flex flex-col p-6">
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>{cert.issuer}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{cert.date}</span>
              </p>

              <h3 className="mt-2.5 text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
                <button
                  type="button"
                  onClick={() => onSelectCert(cert)}
                  className="text-left hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                >
                  {cert.title}
                </button>
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 flex-1">
                {cert.summary[lang]}
              </p>

              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                {cert.code ? (
                  <button
                    type="button"
                    onClick={() => handleCopyCode(cert)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer tabular-nums whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                    title={copy.copyCode}
                  >
                    {copiedId === cert.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                        <span>{copy.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                        <span>{copy.credentialLabel}: {cert.code}</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectCert(cert)}
                    className="no-print text-xs font-semibold text-amber-700 dark:text-amber-300 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                  >
                    {copy.viewDetails}
                  </button>
                )}

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 dark:text-sky-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
                  >
                    {cert.verifyLabel}
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Lab Track Milestone */}
      <article className="print-flat mt-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#162033] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
              <Award className="w-4 h-4" aria-hidden="true" />
              Rajarata University / Lab Track
            </span>
            <span className="font-mono tabular-nums">2026</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {lang === 'si'
              ? 'Solar PV පද්ධති හා Fault Diagnostics'
              : 'Solar PV Systems & Fault Diagnostics'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {lang === 'si'
              ? 'ESP32, INA219, BH1750 සහ DS18B20 භාවිතයෙන් telemetry validation.'
              : 'Bench & outdoor telemetry validation using ESP32, INA219, BH1750, and DS18B20.'}
          </p>
        </div>
      </article>
    </section>
  );
}
