import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Lang, ProjectCategory, ProjectItem, PROJECTS, UI_COPY } from '../data/portfolioData';
import { useReveal } from '../hooks/usePortfolioHooks';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectModal } from './ProjectModal';

export function ProjectsSection({ lang }: { lang: Lang }) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const { ref, visible } = useReveal<HTMLElement>();

  const filtered =
    category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  const tabs: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: UI_COPY.projects.filters.all[lang] },
    { id: 'security-ai', label: UI_COPY.projects.filters['security-ai'][lang] },
    { id: 'infrastructure', label: UI_COPY.projects.filters.infrastructure[lang] },
    { id: 'web-apps', label: UI_COPY.projects.filters['web-apps'][lang] },
    { id: 'education', label: UI_COPY.projects.filters.education[lang] },
  ];

  const getBentoLayout = (projectId: string, isAll: boolean) => {
    if (!isAll) {
      return {
        span: 'lg:col-span-6',
        horizontal: false,
        aspect: 'aspect-[16/9]',
      };
    }
    switch (projectId) {
      case 'cybersec-sentinel':
        return { span: 'lg:col-span-7', horizontal: false, aspect: 'aspect-[16/9]' };
      case 'noc-matrix':
        return { span: 'lg:col-span-5', horizontal: false, aspect: 'aspect-[16/9] lg:aspect-[4/3]' };
      case 'mentoring-archive':
        return { span: 'md:col-span-2 lg:col-span-12', horizontal: true, aspect: 'aspect-[16/9] lg:aspect-auto lg:h-full' };
      default:
        return { span: 'lg:col-span-4', horizontal: false, aspect: 'aspect-[16/10]' };
    }
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`border-b border-zinc-200/80 py-24 dark:border-zinc-800/80 lg:py-28 reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              {UI_COPY.projects.title[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {UI_COPY.projects.subtitle[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg bg-zinc-200/70 p-1 dark:bg-zinc-900"
          >
            {tabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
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

        {/* Asymmetric Editorial Bento Grid: 7+5 / 4+4+4 / 12 horizontal split */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {filtered.map((project) => {
            const layout = getBentoLayout(project.id, category === 'all');

            if (layout.horizontal) {
              return (
                <article
                  key={project.id}
                  onClick={() => setSelected(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                  className={`group grid cursor-pointer grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-400/70 dark:border-zinc-800 dark:bg-[#12141C] dark:hover:border-blue-500/60 lg:grid-cols-12 lg:items-stretch ${layout.span}`}
                >
                  <div className="lg:col-span-7">
                    <ProjectArtwork
                      project={project}
                      className="aspect-[16/9] w-full border-b border-zinc-200 dark:border-zinc-800 lg:h-full lg:min-h-[300px] lg:aspect-auto lg:border-b-0 lg:border-r"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span>
                          {project.categoryLabel[lang]} ·{' '}
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[0.95rem]">
                        {project.summary[lang]}
                      </p>
                      <p className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {project.highlights[lang][0]}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-100 pt-4 text-xs dark:border-zinc-800/80">
                      <span className="truncate text-zinc-500 dark:text-zinc-400">
                        {project.stack.join(' · ')}
                      </span>
                      <span className="font-medium text-blue-600 whitespace-nowrap shrink-0 dark:text-blue-400">
                        {UI_COPY.projects.viewDetails[lang]}
                      </span>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-400/70 focus-visible:outline-blue-500 dark:border-zinc-800 dark:bg-[#12141C] dark:hover:border-blue-500/60 ${layout.span}`}
              >
                <ProjectArtwork
                  project={project}
                  className={`${layout.aspect} w-full border-b border-zinc-200 dark:border-zinc-800`}
                />

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span>
                        {project.categoryLabel[lang]} ·{' '}
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.summary[lang]}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-4 text-xs dark:border-zinc-800/80">
                    <span className="truncate text-zinc-500 dark:text-zinc-400">
                      {project.stack.slice(0, project.featured ? 4 : 3).join(' · ')}
                    </span>
                    <span className="font-medium text-blue-600 whitespace-nowrap shrink-0 dark:text-blue-400">
                      {project.demoType === 'tts' || project.demoType === 'kpr'
                        ? UI_COPY.projects.tryDemo[lang]
                        : UI_COPY.projects.viewDetails[lang]}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selected} lang={lang} onClose={() => setSelected(null)} />
    </section>
  );
}
