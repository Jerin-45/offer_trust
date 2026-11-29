import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  isNightMode: false,
  isDayMode: true,
  toggleTheme: () => {},
  setTheme: () => {},
  setDayMode: () => {},
  setNightMode: () => {}
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem('offertrust_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      // Default check system preference
      if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // Ignored: fallback to light default
    }
    return 'light';
  });

  const applyTheme = useCallback((newTheme) => {
    const root = document.documentElement;
    // Add smooth transition class
    root.classList.add('theme-transition');

    if (newTheme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }

    try {
      localStorage.setItem('offertrust_theme', newTheme);
    } catch {
      // Ignored: fallback to light default
    }

    const timer = setTimeout(() => {
      root.classList.remove('theme-transition');
    }, 350);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  // Listen to system theme changes if user hasn't explicitly set preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemChange = (e) => {
      try {
        const saved = localStorage.getItem('offertrust_theme');
        if (!saved) {
          setThemeState(e.matches ? 'dark' : 'light');
        }
      } catch {
      // Ignored: fallback to light default
    }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, []);

  // Keyboard shortcut: Alt+T or Ctrl+Shift+D to toggle Day/Night Mode
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.altKey && e.key.toLowerCase() === 't') || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd')) {
        e.preventDefault();
        setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setTheme = useCallback((newTheme) => {
    if (newTheme === 'dark' || newTheme === 'light') {
      setThemeState(newTheme);
    }
  }, []);

  const setDayMode = useCallback(() => {
    setThemeState('light');
  }, []);

  const setNightMode = useCallback(() => {
    setThemeState('dark');
  }, []);

  const isNightMode = theme === 'dark';
  const isDayMode = theme === 'light';

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isNightMode,
        isDayMode,
        toggleTheme,
        setTheme,
        setDayMode,
        setNightMode
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
