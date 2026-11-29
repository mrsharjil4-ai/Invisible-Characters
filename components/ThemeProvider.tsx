'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  setTheme: () => {},
  toggleTheme: () => {},
});

const THEME_EVENT = 'invisiblechars-theme-change';
let themeSwitchRaf1: number | null = null;
let themeSwitchRaf2: number | null = null;

function applyThemeClass(theme: Theme) {
  const root = document.documentElement;

  if (themeSwitchRaf1 !== null) cancelAnimationFrame(themeSwitchRaf1);
  if (themeSwitchRaf2 !== null) cancelAnimationFrame(themeSwitchRaf2);

  root.classList.add('theme-switching');

  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  // Force synchronous style resolution while transitions are disabled
  void window.getComputedStyle(document.body || root).backgroundColor;

  themeSwitchRaf1 = requestAnimationFrame(() => {
    themeSwitchRaf2 = requestAnimationFrame(() => {
      root.classList.remove('theme-switching');
      themeSwitchRaf1 = null;
      themeSwitchRaf2 = null;
    });
  });
}

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): Theme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getServerThemeSnapshot(): Theme {
  return 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('theme')) {
          applyThemeClass(event.matches ? 'dark' : 'light');
          window.dispatchEvent(new Event(THEME_EVENT));
        }
      } catch {
        // Ignore storage access errors
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    applyThemeClass(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const currentlyDark = document.documentElement.classList.contains('dark');
    setTheme(currentlyDark ? 'light' : 'dark');
  }, [setTheme]);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
