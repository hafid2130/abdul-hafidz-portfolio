import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Play,
  RotateCcw,
  Square,
  X,
} from 'lucide-react';
import { Lang, ProjectItem, UI_COPY } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

function TtsInteractiveDemo({ lang }: { lang: Lang }) {
  const [text, setText] = useState(
    lang === 'id'
      ? 'Halo, ini adalah demonstrasi sintesis suara langsung menggunakan Web Speech API tanpa server eksternal.'
      : 'Hello, this is a live speech synthesis demo powered directly by your browser Web Speech API.'
  );
  const [speaking, setSpeaking] = useState(false);
  const [voiceLang, setVoiceLang] = useState<'id-ID' | 'en-US'>(lang === 'id' ? 'id-ID' : 'en-US');
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSpeak = () => {
    setError('');
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setError(
        lang === 'id'
          ? 'Browser ini belum mendukung Web Speech Synthesis.'
          : 'This browser does not support Web Speech Synthesis.'
      );
      return;
    }
    const trimmed = text.trim();
    if (!trimmed) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(trimmed);
    utterance.lang = voiceLang;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleReset = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setError('');
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-[#0D0F15]">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
        <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
          {UI_COPY.projects.tryDemo[lang]}
        </h4>
        <div className="inline-flex rounded-lg bg-zinc-200/80 p-0.5 dark:bg-zinc-900">
          <button
            type="button"
            onClick={() => setVoiceLang('id-ID')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
              voiceLang === 'id-ID'
                ? 'bg-white text-zinc-950 dark:bg-zinc-800 dark:text-white'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Bahasa ID
          </button>
          <button
            type="button"
            onClick={() => setVoiceLang('en-US')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
              voiceLang === 'en-US'
                ? 'bg-white text-zinc-950 dark:bg-zinc-800 dark:text-white'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            English US
          </button>
        </div>
      </div>

      <textarea
        value={text}
        maxLength={2000}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        className="w-full resize-none rounded-lg border border-zinc-300 bg-white p-3 text-sm text-zinc-900 transition-colors focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-[#12151E] dark:text-zinc-100"
      />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
          {text.length} / 2,000
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-300 px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {speaking ? <Square className="h-3.5 w-3.5" /> : <RotateCcw className="h-3.5 w-3.5" />}
            <span>{speaking ? (lang === 'id' ? 'Hentikan' : 'Stop') : 'Reset'}</span>
          </button>
          <button
            type="button"
            onClick={handleSpeak}
            disabled={!text.trim()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50 dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{lang === 'id' ? 'Putar Suara' : 'Speak'}</span>
          </button>
        </div>
      </div>
      {error && <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">{error}</p>}
    </div>
  );
}

function KprInteractiveDemo({ lang }: { lang: Lang }) {
  const [propertyPrice, setPropertyPrice] = useState(650000000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [annualRate, setAnnualRate] = useState(7.5);
  const [tenorYears, setTenorYears] = useState(15);

  const result = useMemo(() => {
    const dpAmount = propertyPrice * (downPaymentPct / 100);
    const principal = Math.max(0, propertyPrice - dpAmount);
    const monthlyRate = annualRate / 100 / 12;
    const months = tenorYears * 12;
    const monthly =
      monthlyRate > 0
        ? (principal * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
          (Math.pow(1 + monthlyRate, months) - 1)
        : principal / months;
    const totalPayment = monthly * months;
    const totalInterest = Math.max(0, totalPayment - principal);
    return { dpAmount, principal, monthly, totalInterest };
  }, [propertyPrice, downPaymentPct, annualRate, tenorYears]);

  const formatIDR = (val: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-[#0D0F15]">
      <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
        {lang === 'id' ? 'Simulasi Cicilan KPR' : 'Live KPR Mortgage Simulator'}
      </h4>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs text-zinc-600 dark:text-zinc-400">
            {lang === 'id' ? 'Harga Properti (IDR)' : 'Property Price (IDR)'}
          </span>
          <input
            type="number"
            min={100000000}
            step={25000000}
            value={propertyPrice}
            onChange={(e) => setPropertyPrice(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-sm text-zinc-900 tabular-nums focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-[#12151E] dark:text-white"
          />
        </label>

        <label className="block">
          <span className="flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <span>{lang === 'id' ? 'Uang Muka (DP)' : 'Down Payment'}</span>
            <span className="font-mono tabular-nums">{downPaymentPct}%</span>
          </span>
          <input
            type="range"
            min={10}
            max={60}
            step={5}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="mt-3 w-full accent-blue-600"
          />
        </label>

        <label className="block">
          <span className="flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <span>{lang === 'id' ? 'Suku Bunga / Tahun' : 'Annual Interest Rate'}</span>
            <span className="font-mono tabular-nums">{annualRate.toFixed(1)}%</span>
          </span>
          <input
            type="range"
            min={3}
            max={15}
            step={0.25}
            value={annualRate}
            onChange={(e) => setAnnualRate(Number(e.target.value))}
            className="mt-3 w-full accent-blue-600"
          />
        </label>

        <label className="block">
          <span className="flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <span>{lang === 'id' ? 'Tenor Pinjaman' : 'Loan Tenor'}</span>
            <span className="font-mono tabular-nums">
              {tenorYears} {lang === 'id' ? 'tahun' : 'yrs'}
            </span>
          </span>
          <input
            type="range"
            min={5}
            max={30}
            step={1}
            value={tenorYears}
            onChange={(e) => setTenorYears(Number(e.target.value))}
            className="mt-3 w-full accent-blue-600"
          />
        </label>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-4 dark:border-zinc-800 sm:grid-cols-3">
        <div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {lang === 'id' ? 'Estimasi Cicilan / Bln' : 'Est. Monthly Payment'}
          </p>
          <p className="mt-1 font-mono text-base font-medium text-blue-600 tabular-nums dark:text-blue-400">
            {formatIDR(result.monthly)}
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {lang === 'id' ? 'Pokok Pinjaman' : 'Loan Principal'}
          </p>
          <p className="mt-1 font-mono text-sm font-medium text-zinc-900 tabular-nums dark:text-zinc-100">
            {formatIDR(result.principal)}
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {lang === 'id' ? 'Total Bunga' : 'Total Interest'}
          </p>
          <p className="mt-1 font-mono text-sm font-medium text-zinc-900 tabular-nums dark:text-zinc-100">
            {formatIDR(result.totalInterest)}
          </p>
        </div>
      </div>
    </div>
  );
}

function MentoringGallery({
  images,
  lang,
}: {
  images: NonNullable<ProjectItem['galleryImages']>;
  lang: Lang;
}) {
  const [index, setIndex] = useState(0);
  const current = images[index];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
        <img
          src={current.src}
          alt={current.caption[lang]}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        {images.length > 1 && (
          <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
            <button
              type="button"
              onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
              aria-label="Previous photo"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % images.length)}
              aria-label="Next photo"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 text-xs text-zinc-600 dark:text-zinc-400">
        <p>{current.caption[lang]}</p>
        <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
          {index + 1} / {images.length}
        </span>
      </div>
    </div>
  );
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#11131A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-zinc-800 dark:bg-[#11131A]/95">
          <div className="min-w-0">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {project.categoryLabel[lang]} · <span className="font-mono tabular-nums">{project.year}</span>
            </p>
            <h3
              id="project-modal-title"
              className="truncate font-display text-lg font-semibold text-zinc-950 dark:text-white"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {project.demoType === 'gallery' && project.galleryImages ? (
            <MentoringGallery images={project.galleryImages} lang={lang} />
          ) : (
            <ProjectArtwork project={project} className="aspect-[16/9] w-full rounded-xl border border-zinc-200 dark:border-zinc-800" />
          )}

          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-[0.95rem]">
            {project.description[lang]}
          </p>

          {/* Interactive Micro-Apps right inside the modal */}
          {project.demoType === 'tts' && <TtsInteractiveDemo lang={lang} />}
          {project.demoType === 'kpr' && <KprInteractiveDemo lang={lang} />}

          <div className="border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <h4 className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
              {lang === 'id' ? 'Sorotan Utama' : 'Key Highlights'}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
              {project.highlights[lang].map((point, idx) => (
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

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5 dark:border-zinc-800">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {project.stack.join(' · ')}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-300 px-4 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{UI_COPY.projects.viewCode[lang]}</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400 whitespace-nowrap"
                >
                  <span>{UI_COPY.projects.openLive[lang]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
