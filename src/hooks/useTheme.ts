import { useState, useEffect, useCallback } from 'react';
import type { Theme } from '../types';
import { getSettings, setSettings } from '../utils/storage';

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    // First check localStorage
    const settings = getSettings();
    if (settings.theme) {
      return settings.theme;
    }

    // Fall back to system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    return 'light';
  });

  // Apply theme to document on mount and when it changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    const settings = getSettings();
    setSettings({ ...settings, theme: newTheme });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }, [theme, setTheme]);

  return {
    theme,
    setTheme,
    toggleTheme,
  };
}
