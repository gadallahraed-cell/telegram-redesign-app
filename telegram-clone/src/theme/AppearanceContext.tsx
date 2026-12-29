import React, { createContext, useContext, useMemo, useState } from 'react';

export type ThemeMode = 'light' | 'dark';
export type TextSize = 'small' | 'default' | 'large';

export interface Palette {
  background: string;
  surface: string;
  header: string;
  headerText: string;
  text: string;
  secondaryText: string;
  divider: string;
  chatBackground: string;
  incomingBubble: string;
  outgoingBubble: string;
  inputBackground: string;
  accent: string;
  onAccent: string;
  badge: string;
  mutedBadge: string;
  danger: string;
}

export const ACCENT_COLORS = ['#2AABEE', '#8774E1', '#0ACF83', '#F59E0B', '#EC4899', '#EF4444'];

const TEXT_SCALES: Record<TextSize, number> = { small: 0.9, default: 1, large: 1.15 };

interface AppearanceState {
  mode: ThemeMode;
  accent: string;
  textSize: TextSize;
  colors: Palette;
  /** Scale a font size by the user's text-size setting. */
  fs: (size: number) => number;
  setMode: (mode: ThemeMode) => void;
  setAccent: (accent: string) => void;
  setTextSize: (size: TextSize) => void;
}

const AppearanceContext = createContext<AppearanceState | null>(null);

function buildPalette(mode: ThemeMode, accent: string): Palette {
  if (mode === 'dark') {
    return {
      background: '#0E1621',
      surface: '#17212B',
      header: '#17212B',
      headerText: '#FFFFFF',
      text: '#FFFFFF',
      secondaryText: '#7F91A4',
      divider: '#202B36',
      chatBackground: '#0E1621',
      incomingBubble: '#182533',
      outgoingBubble: '#2B5278',
      inputBackground: '#17212B',
      accent,
      onAccent: '#FFFFFF',
      badge: accent,
      mutedBadge: '#3E546A',
      danger: '#FF595A',
    };
  }
  return {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    header: accent,
    headerText: '#FFFFFF',
    text: '#000000',
    secondaryText: '#707579',
    divider: '#E6E9EC',
    chatBackground: '#DCE8D5',
    incomingBubble: '#FFFFFF',
    outgoingBubble: '#EFFDDE',
    inputBackground: '#FFFFFF',
    accent,
    onAccent: '#FFFFFF',
    badge: '#0ACF83',
    mutedBadge: '#C4C9CC',
    danger: '#E53935',
  };
}

export function AppearanceProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');
  const [accent, setAccent] = useState<string>(ACCENT_COLORS[0]);
  const [textSize, setTextSize] = useState<TextSize>('default');

  const value = useMemo<AppearanceState>(() => {
    const scale = TEXT_SCALES[textSize];
    return {
      mode,
      accent,
      textSize,
      colors: buildPalette(mode, accent),
      fs: (size: number) => Math.round(size * scale),
      setMode,
      setAccent,
      setTextSize,
    };
  }, [mode, accent, textSize]);

  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}

export function useAppearance(): AppearanceState {
  const ctx = useContext(AppearanceContext);
  if (!ctx) throw new Error('useAppearance must be used inside AppearanceProvider');
  return ctx;
}
