'use client';
import { create } from 'zustand';
import type { ThemePreset } from '@acme/themes';

type UiState = {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  role: 'guest' | 'editor' | 'manager' | 'admin';
  setRole: (role: UiState['role']) => void;
  preset: ThemePreset;
  setPreset: (preset: ThemePreset) => void;
};

export const useUiStore = create<UiState>((set) => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  role: 'admin',
  setRole: (role) => set({ role }),
  preset: 'core-enterprise',
  setPreset: (preset) => set({ preset })
}));
