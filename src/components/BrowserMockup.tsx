import type { ReactNode } from 'react';

type Props = {
  url: string;
  href: string;
  siteName: string;
  linkLabel: string;
  children: ReactNode;
  className?: string;
};

/**
 * A website in a browser frame: URL bar with three dots and a lock, a mini
 * site header showing the site name, and the site preview inside. The whole
 * frame is a link to the live site. Replaces PhoneMockup in every showcase
 * (v2 D2.1). No phone frames anywhere.
 */
export default function BrowserMockup({ url, href, siteName, linkLabel, children, className = '' }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={linkLabel}
      className={`group block ${className}`}
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_40px_rgba(10,25,47,0.10)] transition-all duration-300 group-hover:shadow-[0_24px_56px_rgba(10,25,47,0.16)] motion-safe:group-hover:-translate-y-1 dark:border-white/10 dark:bg-navy-900">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-navy-950">
          <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-[#FF5F57]" />
          <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-[#FEBC2E]" />
          <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-[#28C840]" />
          <span className="ml-2 flex flex-1 items-center justify-center gap-1.5 truncate rounded-lg bg-white px-3 py-1.5 text-center font-mono text-[13px] font-medium text-navy-900/70 dark:bg-navy-900 dark:text-slate-300">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            {url}
          </span>
        </div>
        <div className="flex items-center gap-2 border-b border-slate-100 bg-white px-5 py-3 dark:border-white/5 dark:bg-navy-900">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-aqua-500" aria-hidden="true" />
          <span className="truncate text-[15px] font-bold text-navy-900 dark:text-white">{siteName}</span>
        </div>
        {children}
      </div>
    </a>
  );
}
