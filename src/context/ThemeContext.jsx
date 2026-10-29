import React, { createContext, useContext, useState, useEffect } from 'react';
import { themes } from '../data/themes';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('aryaveer_theme');
    return saved && themes[saved] ? saved : 'pista-oat';
  });

  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);

  useEffect(() => {
    const themeConfig = themes[currentTheme] || themes['pista-oat'];
    const root = document.documentElement;

    root.setAttribute('data-theme', currentTheme);

    // Apply CSS Variables
    const { colors } = themeConfig;
    root.style.setProperty('--bg', colors.bg);
    root.style.setProperty('--bg-canvas', colors.bgCanvas);
    root.style.setProperty('--bg-surface', colors.bgSurface);
    root.style.setProperty('--bg-card', colors.bgCard);
    root.style.setProperty('--border', colors.border);
    root.style.setProperty('--border-strong', colors.borderStrong);
    root.style.setProperty('--text-main', colors.textMain);
    root.style.setProperty('--text-muted', colors.textMuted);
    root.style.setProperty('--text-subtle', colors.textSubtle);
    root.style.setProperty('--accent', colors.accent);
    root.style.setProperty('--accent-hover', colors.accentHover);
    root.style.setProperty('--accent-soft', colors.accentSoft);
    root.style.setProperty('--accent-text', colors.accentText);
    root.style.setProperty('--headline-accent', colors.headlineAccent);
    root.style.setProperty('--terminal-bg', colors.terminalBg);
    root.style.setProperty('--terminal-header', colors.terminalHeader);
    root.style.setProperty('--terminal-text', colors.terminalText);
    root.style.setProperty('--terminal-prompt', colors.terminalPrompt);
    root.style.setProperty('--terminal-cursor', colors.terminalCursor);

    localStorage.setItem('aryaveer_theme', currentTheme);
  }, [currentTheme]);

  const setTheme = (themeId) => {
    if (themes[themeId]) {
      setCurrentTheme(themeId);
    }
  };

  const cycleTheme = () => {
    const themeKeys = Object.keys(themes);
    const nextIdx = (themeKeys.indexOf(currentTheme) + 1) % themeKeys.length;
    setCurrentTheme(themeKeys[nextIdx]);
  };

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        themeData: themes[currentTheme] || themes['pista-oat'],
        setTheme,
        cycleTheme,
        isThemeMenuOpen,
        setIsThemeMenuOpen,
        allThemes: themes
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

