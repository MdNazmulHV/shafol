import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'shafol-theme';

function readStored(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

type ThemeValue = {
  dark: boolean;
  toggle: () => void;
  setDark: (d: boolean) => void;
};

const ThemeContext = createContext<ThemeValue | null>(null);

/**
 * Theme state lives in one provider (B116), mirroring LanguageProvider,
 * so a second toggle can never desync from the first. Light is the
 * default. Choice persists in localStorage.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDarkState] = useState<boolean>(() => readStored());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0A192F' : '#ffffff');
    try {
      localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
    } catch {
      // storage unavailable; theme still applies for this visit
    }
  }, [dark]);

  const toggle = useCallback(() => setDarkState((d) => !d), []);
  const setDark = useCallback((d: boolean) => setDarkState(d), []);
  const value = useMemo(() => ({ dark, toggle, setDark }), [dark, toggle, setDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
