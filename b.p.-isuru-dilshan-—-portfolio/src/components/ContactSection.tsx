import { FormEvent, useState } from 'react';
import { Send } from 'lucide-react';
import { Language, PROFILE, UI_COPY } from '../data/portfolio';
import { AboutContactCard } from './AboutContactCard';

interface ContactSectionProps {
  lang: Language;
  onNotify?: () => void;
}

export function ContactSection({ lang, onNotify }: ContactSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const copy = UI_COPY[lang].contact;

  const handleComposeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const resolvedSubject =
      subject.trim() || `Portfolio inquiry from ${senderName.trim() || 'visitor'}`;
    const resolvedBody = senderName.trim()
      ? `${message.trim()}\n\n— ${senderName.trim()}`
      : message.trim();

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(resolvedBody)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-t border-slate-200/80 dark:border-slate-800/80 space-y-10"
    >
      <AboutContactCard lang={lang} onNotify={onNotify} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
            {copy.sectionKicker}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {copy.sectionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {copy.sectionLead}
          </p>
        </div>

        <form
          onSubmit={handleComposeSubmit}
          className="no-print lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#162033] p-6 sm:p-8 space-y-5"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {copy.formTitle}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {copy.nameLabel}
              </span>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={copy.namePlaceholder}
                className="mt-1.5 w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {copy.subjectLabel}
              </span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={copy.subjectPlaceholder}
                className="mt-1.5 w-full min-h-[42px] px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {copy.messageLabel}
            </span>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={copy.messagePlaceholder}
              className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1120] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-y"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {copy.formNote}
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 text-sm font-semibold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#162033]"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {copy.submitBtn}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
