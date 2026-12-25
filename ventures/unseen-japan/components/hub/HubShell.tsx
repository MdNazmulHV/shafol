import React from 'react';
import { BASE, homeUrl, hubUrl, knowledgeMapUrl, plannerUrl, savedUrl, searchUrl } from '@/src/lib/hub';
import Footer from '@/components/Footer';

/**
 * Site-style shell for every Knowledge Hub page: the floating nav from the
 * home page (same classes), hub links, and a footer note. Server component;
 * every href respects NEXT_PUBLIC_BASE_PATH through the hub url helpers.
 */
export default function HubShell({ children }: { children: React.ReactNode }) {
  const links: Array<[string, string]> = [
    [homeUrl(), 'Home'],
    [`${BASE}/map`, 'Travel Map'],
    [`${BASE}/guide`, 'Prefectures'],
    [plannerUrl(), 'Trip Planner'],
    [`${BASE}/train`, 'Trains'],
    [knowledgeMapUrl(), 'Knowledge Map'],
    [hubUrl(), 'Knowledge Hub'],
    [`${BASE}/food`, 'Food'],
    [`${BASE}/quiz`, 'Quiz'],
    [`${BASE}/map-bundles`, 'Map Shop'],
    [`${BASE}/diary`, 'Diary'],
    [`${BASE}/blog`, 'Blog'],
    [`${BASE}/famous`, 'Famous'],
    [searchUrl(), 'Search'],
    [savedUrl(), 'Saved'],
    [`${BASE}/about`, 'About'],
  ];
  return (
    <main>
      <nav className="nav" aria-label="Knowledge Hub">
        <a className="logo" href={homeUrl()} aria-label="Unseen Japan home">
          <span className="logo-mark" aria-hidden="true" />
          <span>
            <span className="logo-name">Unseen Japan</span>
            <br />
            <span className="logo-sub">by Shafol Ventures</span>
          </span>
        </a>
        <div className="nav-links">
          {links.map(([href, label]) => (
            <a key={href + label} href={href}>{label}</a>
          ))}
        </div>
        {/* Mobile menu (≤960px, where .nav-links is hidden): native
            details/summary, so this server component needs no JS. */}
        <details className="nav-menu">
          <summary aria-label="Open menu">
            <span aria-hidden="true">☰</span> Menu
          </summary>
          <div className="nav-menu-panel">
            {links.map(([href, label]) => (
              <a key={href + label} href={href}>{label}</a>
            ))}
          </div>
        </details>
      </nav>

      {children}

      <Footer lang="en" />
    </main>
  );
}
