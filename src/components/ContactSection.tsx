import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolioData';
import { useReveal } from '../hooks/usePortfolioHooks';

export function ContactSection({ lang }: { lang: Lang }) {
  const { ref, visible } = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const topics = UI_COPY.contact.formTopics[lang];
  const currentTopic = topics[topicIndex] ?? topics[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${currentTopic} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${currentTopic}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 lg:py-28 reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Direct Channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                {UI_COPY.contact.title[lang]}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                {UI_COPY.contact.subtitle[lang]}
              </p>

              <div className="mt-10 divide-y divide-zinc-200 border-t border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate text-sm font-medium text-zinc-900 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-zinc-200 px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <span>{UI_COPY.contact.copied[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{UI_COPY.contact.copyEmail[lang]}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 py-4">
                  <Phone className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <a
                    href={PROFILE.phoneHref}
                    className="font-mono text-sm text-zinc-900 tabular-nums hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3 py-4">
                  <MapPin className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span className="text-sm text-zinc-700 dark:text-zinc-300">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
              >
                <span>{UI_COPY.nav.downloadCv[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Clean Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#12141C] sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {UI_COPY.contact.formName[lang]}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    className="mt-2 h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-950 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-[#0B0D13] dark:text-white dark:focus:bg-[#0B0D13]"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {UI_COPY.contact.formEmail[lang]}
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    className="mt-2 h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-950 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-[#0B0D13] dark:text-white dark:focus:bg-[#0B0D13]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {UI_COPY.contact.formTopic[lang]}
                </span>
                <select
                  value={topicIndex}
                  onChange={(e) => setTopicIndex(Number(e.target.value))}
                  className="mt-2 h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-950 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-[#0B0D13] dark:text-white"
                >
                  {topics.map((option, idx) => (
                    <option key={option} value={idx}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {UI_COPY.contact.formMessage[lang]}
                </span>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  className="mt-2 w-full resize-none rounded-lg border border-zinc-300 bg-zinc-50 p-3.5 text-sm text-zinc-950 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-[#0B0D13] dark:text-white"
                />
              </label>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-700 active:scale-[0.98] dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400 whitespace-nowrap"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.contact.formSubmit[lang]}</span>
                </button>

                {submitted && (
                  <p className="text-xs text-emerald-700 dark:text-emerald-400">
                    {UI_COPY.contact.formSuccess[lang]}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
