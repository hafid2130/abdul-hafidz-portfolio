import {
  ADDITIONAL_CREDENTIALS,
  CERTIFICATIONS,
  EDUCATION,
  Lang,
  UI_COPY,
} from '../data/portfolioData';
import { useReveal } from '../hooks/usePortfolioHooks';

export function CredentialsSection({ lang }: { lang: Lang }) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="credentials"
      ref={ref}
      className={`border-b border-zinc-200/80 bg-zinc-100/45 py-24 dark:border-zinc-800/80 dark:bg-[#0D0F15] lg:py-28 reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
            {UI_COPY.credentials.title[lang]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {UI_COPY.credentials.subtitle[lang]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Primary Certifications & Awards */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
              {UI_COPY.credentials.certHeading[lang]}
            </h3>
            <ul className="mt-6 divide-y divide-zinc-200 border-t border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              {CERTIFICATIONS.map((cred) => (
                <li
                  key={cred.title}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="sm:col-span-9">
                    <p className="font-display text-[1.02rem] font-semibold text-zinc-950 dark:text-white">
                      {cred.title}
                    </p>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {cred.issuer}
                    </p>
                    {cred.detail && (
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {cred.detail[lang]}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-3 sm:text-right">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                      {cred.date}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Education + Additional Credentials */}
          <div className="space-y-12 lg:col-span-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                {UI_COPY.credentials.eduHeading[lang]}
              </h3>
              <ul className="mt-6 divide-y divide-zinc-200 border-t border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {EDUCATION.map((edu) => (
                  <li key={edu.title} className="py-5">
                    <p className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                      {edu.date}
                    </p>
                    <p className="mt-1.5 font-display text-base font-semibold text-zinc-950 dark:text-white">
                      {edu.title}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                      {edu.issuer}
                    </p>
                    {edu.detail && (
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {edu.detail[lang]}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                {UI_COPY.credentials.additionalHeading[lang]}
              </h3>
              <ul className="mt-5 divide-y divide-zinc-200 border-t border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {ADDITIONAL_CREDENTIALS.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">{item.title}</p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.issuer}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap shrink-0 dark:text-zinc-400">
                      {item.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
