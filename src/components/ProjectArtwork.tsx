import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectArtwork({ project, className = '' }: ProjectArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (project.visualType === 'mentoring') {
    return (
      <div className={`relative overflow-hidden bg-zinc-900 ${className}`}>
        {!imgError ? (
          <img
            src="./images/ai4y.jpg"
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-900 text-zinc-400">
            <GraduationCap className="h-8 w-8" />
            <span className="text-xs">AI4Y &amp; Kampus Merdeka</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-zinc-100/90 dark:bg-[#151822] ${className}`}
    >
      {project.visualType === 'sentinel' && (
        <svg viewBox="0 0 480 260" className="h-full w-full p-6 text-zinc-800 dark:text-zinc-200" aria-hidden="true">
          <defs>
            <pattern id="sent-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="480" height="260" fill="url(#sent-grid)" />
          {/* Shield contour */}
          <path
            d="M240 34 L318 62 V128 C318 178 282 214 240 228 C198 214 162 178 162 128 V62 Z"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />
          <path
            d="M240 52 L302 74 V126 C302 167 273 196 240 208 C207 196 178 167 178 126 V74 Z"
            fill="#3B82F6"
            fillOpacity="0.08"
          />
          {/* Node matrix around shield */}
          <g stroke="currentColor" strokeOpacity="0.22" strokeWidth="1">
            <line x1="72" y1="84" x2="162" y2="96" />
            <line x1="68" y1="168" x2="166" y2="148" />
            <line x1="408" y1="84" x2="318" y2="96" />
            <line x1="412" y1="168" x2="314" y2="148" />
          </g>
          <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="currentColor" fillOpacity="0.72">
            <rect x="28" y="70" width="84" height="26" rx="6" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.16" />
            <text x="41" y="87">CVE TRIAGE</text>

            <rect x="24" y="155" width="88" height="26" rx="6" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.16" />
            <text x="37" y="172">YARA RULES</text>

            <rect x="368" y="70" width="84" height="26" rx="6" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.16" />
            <text x="383" y="87">MITRE ATT&amp;CK</text>

            <rect x="364" y="155" width="92" height="26" rx="6" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.16" />
            <text x="379" y="172">DEOBFUSCATE</text>
          </g>
          <path d="M222 128 L236 142 L262 112" fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {project.visualType === 'noc' && (
        <svg viewBox="0 0 480 260" className="h-full w-full p-6 text-zinc-800 dark:text-zinc-200" aria-hidden="true">
          <g stroke="currentColor" strokeOpacity="0.12" strokeWidth="1">
            <line x1="40" y1="60" x2="440" y2="60" />
            <line x1="40" y1="110" x2="440" y2="110" />
            <line x1="40" y1="160" x2="440" y2="160" />
            <line x1="40" y1="210" x2="440" y2="210" />
          </g>
          {/* Throughput wave */}
          <path
            d="M40 185 C85 170, 105 110, 150 122 C195 134, 215 78, 260 94 C305 110, 325 142, 370 100 C400 72, 420 82, 440 68"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2.2"
          />
          <path
            d="M40 185 C85 170, 105 110, 150 122 C195 134, 215 78, 260 94 C305 110, 325 142, 370 100 C400 72, 420 82, 440 68 L440 210 L40 210 Z"
            fill="#3B82F6"
            fillOpacity="0.09"
          />
          {/* Secondary RTT trace */}
          <path
            d="M40 198 C90 192, 130 165, 180 170 C230 175, 270 148, 320 156 C370 164, 405 132, 440 140"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <g fill="#3B82F6">
            <circle cx="150" cy="122" r="4" />
            <circle cx="260" cy="94" r="4" />
            <circle cx="370" cy="100" r="4" />
          </g>
          <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="currentColor" fillOpacity="0.65">
            <text x="40" y="42">WEBSOCKET STREAM · RTT &amp; THROUGHPUT</text>
            <text x="40" y="232">NODE-JKT-01</text>
            <text x="200" y="232">NODE-SDWAN-04</text>
            <text x="372" y="232">NODE-EDGE-09</text>
          </g>
        </svg>
      )}

      {project.visualType === 'sentiment' && (
        <svg viewBox="0 0 360 200" className="h-full w-full p-6 text-zinc-800 dark:text-zinc-200" aria-hidden="true">
          <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1">
            <line x1="28" y1="100" x2="332" y2="100" />
            <line x1="28" y1="50" x2="332" y2="50" strokeDasharray="3 4" />
            <line x1="28" y1="150" x2="332" y2="150" strokeDasharray="3 4" />
          </g>
          <g fill="#3B82F6" fillOpacity="0.8">
            <rect x="44" y="64" width="18" height="36" rx="3" />
            <rect x="76" y="42" width="18" height="58" rx="3" />
            <rect x="108" y="74" width="18" height="26" rx="3" />
            <rect x="172" y="54" width="18" height="46" rx="3" />
            <rect x="204" y="38" width="18" height="62" rx="3" />
            <rect x="268" y="62" width="18" height="38" rx="3" />
            <rect x="300" y="48" width="18" height="52" rx="3" />
          </g>
          <g fill="currentColor" fillOpacity="0.28">
            <rect x="140" y="100" width="18" height="42" rx="3" />
            <rect x="236" y="100" width="18" height="30" rx="3" />
          </g>
          <text x="28" y="178" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="currentColor" fillOpacity="0.6">
            POLARITY INDEX · NLP TEXT STREAM
          </text>
        </svg>
      )}

      {project.visualType === 'tts' && (
        <svg viewBox="0 0 360 200" className="h-full w-full p-6 text-zinc-800 dark:text-zinc-200" aria-hidden="true">
          <g fill="#3B82F6">
            {[28, 44, 62, 48, 86, 68, 96, 58, 76, 40, 88, 62, 44, 70, 52, 32, 60, 42, 24].map((h, i) => (
              <rect
                key={i}
                x={36 + i * 15}
                y={94 - h / 2}
                width="7"
                height={h}
                rx="3.5"
                fillOpacity={0.35 + ((i % 5) * 0.14)}
              />
            ))}
          </g>
          <text x="36" y="174" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="currentColor" fillOpacity="0.6">
            WEB SPEECH API · 2,000 CHAR LIMIT
          </text>
        </svg>
      )}

      {project.visualType === 'kpr' && (
        <svg viewBox="0 0 360 200" className="h-full w-full p-6 text-zinc-800 dark:text-zinc-200" aria-hidden="true">
          <line x1="32" y1="156" x2="328" y2="156" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="32" y1="36" x2="32" y2="156" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
          <path
            d="M32 48 Q 160 58, 326 152"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2.4"
          />
          <path
            d="M32 48 Q 160 58, 326 152 L 326 156 L 32 156 Z"
            fill="#3B82F6"
            fillOpacity="0.09"
          />
          <path
            d="M32 146 Q 165 110, 326 78"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text x="32" y="178" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="currentColor" fillOpacity="0.6">
            AMORTIZATION CURVE · ANNUITY SCHEDULE
          </text>
        </svg>
      )}
    </div>
  );
}
