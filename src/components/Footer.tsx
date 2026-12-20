import { ArrowUp } from 'lucide-react';
import { Lang, UI_COPY } from '../data/portfolioData';

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="border-t border-zinc-200/80 py-10 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row lg:px-8">
        <p>{UI_COPY.footer.rights[lang]}</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white whitespace-nowrap"
        >
          <span>{UI_COPY.footer.backToTop[lang]}</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
