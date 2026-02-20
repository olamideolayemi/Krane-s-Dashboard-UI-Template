'use client';
import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from './button';
import { useTheme } from '../providers/theme-provider';

export function ThemeToggle() {
  const { mode, setMode } = useTheme();
  const isDark = mode === 'dark';

  return (
    <Button variant="outline" size="sm" onClick={() => setMode(isDark ? 'light' : 'dark')} aria-label="Toggle theme mode">
      {isDark ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />} {isDark ? 'Light' : 'Dark'}
    </Button>
  );
}
