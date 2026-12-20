import { COMPETENCY_GROUPS, Lang, UI_COPY } from '../data/portfolioData';
import { useReveal } from '../hooks/usePortfolioHooks';

export function AboutSection({ lang }: { lang: Lang }) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`border-b border-zinc-200/80 py-24 dark:border-zinc-800/80 lg:py-28 reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              {UI_COPY.about.title[lang]}
            </h2>
            <p className="mt-6 font-serif text-xl italic leading-relaxed text-zinc-800 dark:text-zinc-200">
              “{UI_COPY.about.quote[lang]}”
            </p>
          </div>

          <div className="space-y-5 text-[0.98rem] leading-relaxed text-zinc-600 dark:text-zinc-300 lg:col-span-7">
            <p>{UI_COPY.about.body1[lang]}</p>
            <p>{UI_COPY.about.body2[lang]}</p>
          </div>
        </div>

        {/* 3-Column Editorial Competency Index (zero pills, zero nested boxes) */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-zinc-200 pt-12 dark:border-zinc-800 md:grid-cols-3 md:gap-12">
          {COMPETENCY_GROUPS.map((group) => (
            <div key={group.index} className="flex flex-col">
              <span className="font-mono text-xs text-blue-600 dark:text-blue-400 tabular-nums">
                {group.index}.
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                {group.title[lang]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {group.summary[lang]}
              </p>
              <p className="mt-5 text-xs leading-loose text-zinc-700 dark:text-zinc-300">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
