import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-30 no-print p-3 rounded-full bg-slate-900 text-white dark:bg-amber-500 dark:text-slate-950 shadow-lg hover:scale-105 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
    >
      <ArrowUp className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
