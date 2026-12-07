import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'shafol-theme';

function readStored(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

/** Light is the default. Choice persists in localStorage. */
export function useTheme() {
  const [dark, setDark] = useState<boolean>(() => readStored());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
    } catch {
      // storage unavailable; theme still applies for this visit
    }
  }, [dark]);

  const toggle = useCallback(() => setDark((d) => !d), []);

  return { dark, toggle };
}
