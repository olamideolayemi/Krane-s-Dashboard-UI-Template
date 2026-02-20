'use client';
import * as React from 'react';
import { ThemeProvider as NextThemesProvider, useTheme as useNextTheme } from 'next-themes';

export type ThemePreset = 'core-enterprise' | 'material-polished' | 'midnight-dark';

function applyThemePreset(target: HTMLElement, preset: ThemePreset) {
  const classes = {
    'core-enterprise': 'theme-core-enterprise',
    'material-polished': 'theme-material-polished',
    'midnight-dark': 'theme-midnight-dark dark'
  } as const;

  target.classList.remove('theme-core-enterprise', 'theme-material-polished', 'theme-midnight-dark', 'dark');
  for (const className of classes[preset].split(' ')) {
    target.classList.add(className);
  }
}

type ThemeContextValue = {
  mode: 'light' | 'dark';
  setMode: (mode: 'light' | 'dark') => void;
  preset: ThemePreset;
  setPreset: (preset: ThemePreset) => void;
};

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <ThemeBridge>{children}</ThemeBridge>
    </NextThemesProvider>
  );
}

function ThemeBridge({ children }: { children: React.ReactNode }) {
  const { resolvedTheme, setTheme } = useNextTheme();
  const [preset, setPreset] = React.useState<ThemePreset>('core-enterprise');

  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      applyThemePreset(document.documentElement, preset);
    }
  }, [preset]);

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      mode: resolvedTheme === 'dark' ? 'dark' : 'light',
      setMode: setTheme,
      preset,
      setPreset
    }),
    [preset, resolvedTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = React.useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
