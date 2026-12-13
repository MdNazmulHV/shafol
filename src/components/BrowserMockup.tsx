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
export default function BrowserMockup({ url, href, linkLabel, children, className = '' }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={linkLabel}
      className={`group shot-zoom block ${className}`}
    >
      <div className="overflow-hidden rounded-[30px] border border-[#E5EFF1] bg-white shadow-card transition-colors duration-300 group-hover:border-aqua-300 dark:border-white/10 dark:bg-navy-900">
        <div className="flex items-center gap-2 border-b border-[#E5EFF1] bg-[#F7FAFC] px-4 py-3 dark:border-white/10 dark:bg-navy-950">
          <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-300" />
          <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-300" />
          <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-aqua-400" />
          <span className="ml-2 flex flex-1 items-center justify-center gap-1.5 truncate rounded-full bg-white px-3 py-1.5 text-center font-mono text-[13px] font-medium text-[#475D65] dark:bg-navy-900 dark:text-slate-300">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            {url}
          </span>
        </div>
        <div className="aspect-[4/3] overflow-hidden [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_img]:object-top">{children}</div>
      </div>
    </a>
  );
}
