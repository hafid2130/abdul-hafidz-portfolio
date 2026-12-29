import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Globe, Moon, Sun, User } from 'lucide-react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData';

interface HeroProps {
  lang: Lang;
  onSetLang: (lang: Lang) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Hero({ lang, onSetLang, isDark, onToggleTheme }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80 pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle architectural background grid */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Split-screen hero with matched height */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left column: Controls + Typographic anchor */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Inline Workspace Preferences (keeps header clean!) */}
              <div className="hero-enter flex flex-wrap items-center justify-between gap-4 pb-8" style={{ animationDelay: '0ms' }}>
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {UI_COPY.hero.kicker[lang]}
                </p>

                <div className="flex items-center gap-2">
                  {/* Language segmented switch */}
                  <div
                    role="group"
                    aria-label="Language"
                    className="inline-flex items-center rounded-lg bg-zinc-200/70 p-0.5 dark:bg-zinc-800/80"
                  >
                    <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => onSetLang('id')}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                        lang === 'id'
                          ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-950 dark:text-white'
                          : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                      }`}
                    >
                      ID
                    </button>
                    <button
                      type="button"
                      onClick={() => onSetLang('en')}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                        lang === 'en'
                          ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-950 dark:text-white'
                          : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                      }`}
                    >
                      EN
                    </button>
                  </div>

                  {/* Theme switch */}
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white whitespace-nowrap shrink-0"
                  >
                    {isDark ? (
                      <>
                        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{UI_COPY.hero.themeLight[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{UI_COPY.hero.themeDark[lang]}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <h1
                className="hero-enter font-display text-[clamp(2.35rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-zinc-950 dark:text-white"
                style={{ animationDelay: '70ms' }}
              >
                {UI_COPY.hero.headline[lang]}
              </h1>

              <p
                className="hero-enter mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-[1.0625rem]"
                style={{ animationDelay: '140ms' }}
              >
                {UI_COPY.hero.lead[lang]}
              </p>
            </div>

            <div
              className="hero-enter mt-10 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '210ms' }}
            >
              <a
                href="#projects"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-700 active:scale-[0.98] dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400 whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-transparent px-5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 py-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Single sharp executive portrait matching left height */}
          <div
            className="hero-enter relative lg:col-span-5"
            style={{ animationDelay: '160ms' }}
          >
            <div className="relative h-full min-h-[360px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 lg:min-h-[460px]">
              {!imgError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.025]"
                />
              ) : (
                <div className="flex h-full min-h-[360px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-200 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950">
                  <User className="h-12 w-12 text-zinc-400 dark:text-zinc-600" />
                  <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {PROFILE.name}
                  </span>
                </div>
              )}

              {/* Measured bottom scrim for crisp caption legibility */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6">
                <p className="font-display text-sm font-medium text-white">
                  {UI_COPY.hero.portraitCaption[lang]}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-200/90 tabular-nums">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip below split */}
        <div
          className="hero-enter mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-zinc-200 pt-10 dark:border-zinc-800 lg:mt-16 lg:grid-cols-4"
          style={{ animationDelay: '280ms' }}
        >
          {UI_COPY.metrics.map((metric) => (
            <div key={metric.label.en}>
              <p className="font-mono text-3xl font-medium tracking-tight text-zinc-950 tabular-nums dark:text-white sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {metric.label[lang]}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {metric.note[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MarqueeRibbon({ lang }: { lang: Lang }) {
  const leadItem =
    lang === 'id'
      ? '20+ Tahun Pengalaman Gabungan · Bisnis, IT & Edukasi Teknis'
      : '20+ Years Combined Experience · Business, IT & Technical Education';
  const items = [leadItem, ...UI_COPY.marqueeItems[lang]];
  const repeated = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="border-b border-zinc-200/80 bg-zinc-100/70 py-4 dark:border-zinc-800/80 dark:bg-[#0F1117]"
    >
      <div className="marquee-wrapper mx-auto max-w-4xl overflow-hidden px-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track">
          {repeated.map((label, idx) => (
            <div key={`${label}-${idx}`} className="flex items-center gap-8 pr-8">
              <span className="font-serif text-sm italic text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                {label}
              </span>
              <span className="text-xs text-zinc-400 dark:text-zinc-600">·</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
