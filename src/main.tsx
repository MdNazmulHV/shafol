import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import SmoothScroll from './components/SmoothScroll';
import { LanguageProvider } from './hooks/useLanguage';
import { ThemeProvider } from './hooks/useTheme';
import 'lenis/dist/lenis.css';
// Fonts per Shafol DESIGN.md: Hind Siliguri for Bengali and IBM Plex
// Mono for section labels load from Google Fonts in index.html.
// Latin UI: Inter 500/600, self-hosted via Fontsource.
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './index.css';

const app = (
  <StrictMode>
    <LanguageProvider initialLang={window.location.pathname.startsWith('/bn') ? 'bn' : undefined}>
      <ThemeProvider>
        <BrowserRouter>
          <SmoothScroll />
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </LanguageProvider>
  </StrictMode>
);

// Pages are prerendered at build time in English + light (the default
// first paint), so hydrate that HTML instead of re-rendering it.
// Visitors who previously chose Bangla or dark mode would not match
// the prerendered tree, so they get a clean client render instead.
const rootEl = document.getElementById('root')!;
let storedPreference = false;
try {
  storedPreference =
    window.location.pathname.startsWith('/bn') ||
    localStorage.getItem('shafol-lang-v2') === 'bn' ||
    localStorage.getItem('shafol-theme') === 'dark';
} catch {
  storedPreference = false;
}
if (rootEl.hasChildNodes() && !storedPreference) {
  hydrateRoot(rootEl, app);
} else {
  rootEl.innerHTML = '';
  createRoot(rootEl).render(app);
}
