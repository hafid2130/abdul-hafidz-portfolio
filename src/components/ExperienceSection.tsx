import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EXPERIENCES, Lang, UI_COPY } from '../data/portfolioData';
import { useReveal } from '../hooks/usePortfolioHooks';

type TrackFilter = 'all' | 'education' | 'infrastructure' | 'development';

export function ExperienceSection({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<TrackFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    hacktiv8: true,
    orbit: true,
  });
  const { ref, visible } = useReveal<HTMLElement>();

  const filtered =
    filter === 'all' ? EXPERIENCES : EXPERIENCES.filter((item) => item.track === filter);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs: { id: TrackFilter; label: string }[] = [
    { id: 'all', label: UI_COPY.experience.filters.all[lang] },
    { id: 'education', label: UI_COPY.experience.filters.education[lang] },
    { id: 'infrastructure', label: UI_COPY.experience.filters.infrastructure[lang] },
    { id: 'development', label: UI_COPY.experience.filters.development[lang] },
  ];

  return (
    <section
      id="experience"
      ref={ref}
      className={`border-b border-zinc-200/80 bg-zinc-100/45 py-24 dark:border-zinc-800/80 dark:bg-[#0D0F15] lg:py-28 reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              {UI_COPY.experience.title[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {UI_COPY.experience.subtitle[lang]}
            </p>
          </div>

          {/* Interactive segmented filter */}
          <div
            role="tablist"
            aria-label="Filter experience by track"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg bg-zinc-200/70 p-1 dark:bg-zinc-900"
          >
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-divided editorial rows */}
        <div className="mt-12 divide-y divide-zinc-200 border-t border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {filtered.map((item) => {
            const isOpen = !!expandedIds[item.id];
            return (
              <article key={item.id} className="group">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-1 gap-3 py-7 text-left transition-colors duration-150 md:grid-cols-12 md:items-start md:gap-8"
                >
                  <div className="md:col-span-3">
                    <p className="font-mono text-xs font-medium text-zinc-600 tabular-nums dark:text-zinc-400">
                      {item.period}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
                      {item.location}
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400 sm:text-xl">
                      {item.role[lang]}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                      {item.company}
                    </p>
                  </div>

                  <div className="flex items-center justify-end md:col-span-1">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all duration-200 group-hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-400 dark:group-hover:border-zinc-600">
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>

                {/* Smoothly revealed highlights */}
                {isOpen && (
                  <div className="grid grid-cols-1 pb-7 md:grid-cols-12 md:gap-8">
                    <div className="hidden md:col-span-3 md:block" />
                    <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 md:col-span-8">
                      {item.highlights[lang].map((point, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
