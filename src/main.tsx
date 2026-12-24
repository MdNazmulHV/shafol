import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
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
