import { create } from 'zustand';

interface ThemeState {
  isTransitioning: boolean;
  originX: number;
  originY: number;
  targetTheme: 'light' | 'dark' | null;
  startTransition: (theme: 'light' | 'dark', x: number, y: number) => void;
  endTransition: () => void;
  hasPreloaded: boolean;
  setHasPreloaded: (value: boolean) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  isTransitioning: false,
  originX: 0,
  originY: 0,
  targetTheme: null,
  hasPreloaded: false,
  startTransition: (theme, x, y) => set({ 
    isTransitioning: true, 
    targetTheme: theme,
    originX: x,
    originY: y
  }),
  endTransition: () => set({ isTransitioning: false, targetTheme: null }),
  setHasPreloaded: (value) => set({ hasPreloaded: value }),
}));
