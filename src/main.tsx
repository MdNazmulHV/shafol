import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import SmoothScroll from './components/SmoothScroll';
import { LanguageProvider } from './hooks/useLanguage';
import { ThemeProvider } from './hooks/useTheme';
import 'lenis/dist/lenis.css';
// Self-hosted fonts (Fontsource): no Google Fonts request at runtime.
// Bangla (both body and headings): Noto Sans Bengali Variable, one
// typeface only, Unseen Bangladesh style, body 400, headings 450,
// logo words 600. Latin UI: Inter 500/600.
import '@fontsource-variable/noto-sans-bengali';
import '@fontsource/baloo-da-2/800.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './index.css';

// PWA: register the service worker in production only. The worker is
// network-first for pages, so a new deploy is never masked by stale cache.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => undefined);
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <ThemeProvider>
        <BrowserRouter>
          <SmoothScroll />
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </LanguageProvider>
  </StrictMode>,
);
