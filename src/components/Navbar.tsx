import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData';
import { useActiveSection, useScrollProgress } from '../hooks/usePortfolioHooks';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const SECTION_IDS = ['about', 'experience', 'projects', 'credentials', 'contact'];

export function Navbar({ lang, onToggleLang, isDark, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress();
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const navItems = [
    { id: 'about', label: UI_COPY.nav.about[lang] },
    { id: 'experience', label: UI_COPY.nav.experience[lang] },
    { id: 'projects', label: UI_COPY.nav.projects[lang] },
    { id: 'credentials', label: UI_COPY.nav.credentials[lang] },
    { id: 'contact', label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAFAFB]/90 dark:bg-[#0A0B0F]/90 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-white whitespace-nowrap shrink-0"
        >
          {PROFILE.brand}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-blue-600 dark:bg-blue-400 origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (mobile menu button only on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PROFILE.cvPdfUrl}
            download="CV-Abdul-Hafidz-Murtono.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-blue-600 active:scale-[0.98] dark:bg-white dark:text-zinc-950 dark:hover:bg-blue-400 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{UI_COPY.nav.downloadCv[lang]}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-900 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-blue-600 dark:bg-blue-500 transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="border-b border-zinc-200 bg-[#FAFAFB] px-6 py-5 dark:border-zinc-800 dark:bg-[#0A0B0F] md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center border-b border-zinc-100 text-sm font-medium text-zinc-800 transition-colors hover:text-blue-600 dark:border-zinc-900 dark:text-zinc-200 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                className="rounded-md border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300 whitespace-nowrap"
              >
                {isDark ? UI_COPY.hero.themeLight[lang] : UI_COPY.hero.themeDark[lang]}
              </button>
              <button
                type="button"
                onClick={onToggleLang}
                className="rounded-md border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300 whitespace-nowrap"
              >
                {lang === 'id' ? 'English' : 'Bahasa Indonesia'}
              </button>
            </div>
            <a
              href={PROFILE.cvPdfUrl}
              download="CV-Abdul-Hafidz-Murtono.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{UI_COPY.nav.downloadCv[lang]}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
