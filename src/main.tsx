import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import SmoothScroll from './components/SmoothScroll';
import { LanguageProvider } from './hooks/useLanguage';
import 'lenis/dist/lenis.css';
// Self-hosted fonts (Fontsource): no Google Fonts request at runtime.
// Headings: Anek Bangla 600/700/800. Body: Hind Siliguri 400/500/600/700.
// Latin UI: Inter 500/600.
import '@fontsource/hind-siliguri/400.css';
import '@fontsource/hind-siliguri/500.css';
import '@fontsource/hind-siliguri/600.css';
import '@fontsource/hind-siliguri/700.css';
import '@fontsource/anek-bangla/600.css';
import '@fontsource/anek-bangla/700.css';
import '@fontsource/anek-bangla/800.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <BrowserRouter>
        <SmoothScroll />
        <App />
      </BrowserRouter>
    </LanguageProvider>
  </StrictMode>,
);
