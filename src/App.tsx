import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero, MarqueeRibbon } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { Lang } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved ? saved === 'dark' : true;
  });

  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'id';
    const saved = window.localStorage.getItem('portfolio-lang');
    return saved === 'en' ? 'en' : 'id';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('portfolio-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#FAFAFB] text-[#111318] transition-colors duration-200 dark:bg-[#0A0B0F] dark:text-[#F4F5F8]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'id' ? 'en' : 'id'))}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />
      <main>
        <Hero
          lang={lang}
          onSetLang={setLang}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />
        <MarqueeRibbon lang={lang} />
        <AboutSection lang={lang} />
        <ExperienceSection lang={lang} />
        <ProjectsSection lang={lang} />
        <CredentialsSection lang={lang} />
        <ContactSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
