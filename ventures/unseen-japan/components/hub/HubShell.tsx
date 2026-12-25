import React from 'react';
import {
  ALL_CATEGORIES, ALL_REGIONS, categoryUrl, creditsUrl, homeUrl, hubUrl, itinerariesUrl,
  knowledgeMapUrl, plannerUrl, regionUrl, savedUrl, searchUrl, stationsUrl,
} from '@/src/lib/hub';

/**
 * Site-style shell for every Knowledge Hub page: the floating nav from the
 * home page (same classes), hub links, and a footer note. Server component;
 * every href respects NEXT_PUBLIC_BASE_PATH through the hub url helpers.
 */
export default function HubShell({ children }: { children: React.ReactNode }) {
  const links: Array<[string, string]> = [
    [homeUrl(), '← Home'],
    [hubUrl(), 'Knowledge Hub'],
    [knowledgeMapUrl(), 'Knowledge Map'],
    [hubUrl('#regions'), 'Regions'],
    [hubUrl('#explore'), 'Explore'],
    [stationsUrl(), 'Stations'],
    [itinerariesUrl(), 'Itineraries'],
    [savedUrl(), 'Saved'],
    [searchUrl(), 'Search'],
    [plannerUrl(), 'Trip Planner'],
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
      </nav>

      {children}

      <footer>
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <a className="logo" href={homeUrl()} style={{ marginBottom: 16 }}>
                <span className="logo-mark" aria-hidden="true" />
                <span>
                  <span className="logo-name" style={{ color: '#fff' }}>Unseen Japan</span>
                  <br />
                  <span className="logo-sub" style={{ color: '#9fb0d8' }}>
                    by Shafol Ventures
                  </span>
                </span>
              </a>
              <p style={{ color: '#c3cdea', maxWidth: 460, marginTop: 14 }}>
                The Knowledge Hub: every place, region, prefecture, station
                and season in our Japan dataset, with the stories and hidden
                tips behind each pin. Ask the Unseen Guide on the home page
                when you want a route shaped around you.
              </p>
              <div className="footer-links hub-footer-links" style={{ marginTop: 22 }}>
                <a href={hubUrl()}>Knowledge Hub</a>
                <a href={knowledgeMapUrl()}>Knowledge Map</a>
                <a href={stationsUrl()}>Station hubs</a>
                <a href={itinerariesUrl()}>Itineraries</a>
                <a href={savedUrl()}>Saved &amp; visited</a>
                <a href={searchUrl()}>Search</a>
                <a href={plannerUrl()}>Trip Planner</a>
                <a href={creditsUrl()}>Photo credits</a>
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: 10 }}>Regions</h3>
              <div className="footer-links hub-footer-links">
                {ALL_REGIONS.map((region) => (
                  <a key={region} href={regionUrl(region)}>{region}</a>
                ))}
              </div>
              <h3 style={{ fontSize: '1.2rem', margin: '24px 0 10px' }}>Explore</h3>
              <div className="footer-links hub-footer-links">
                {ALL_CATEGORIES.map((category) => (
                  <a key={category} href={categoryUrl(category)}>{category}</a>
                ))}
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Unseen Japan — a Shafol Ventures project.
            </span>
            <span>
              Times and seasons are guidance — check before you travel.
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
