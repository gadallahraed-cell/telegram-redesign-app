// Language state for the whole app.
//
// The toggle in Settings > Language switches between English (LTR) and
// Arabic (RTL) live, without restarting the app. Instead of
// I18nManager.forceRTL (which needs a reload in Expo Go), components use
// the direction helpers below: `row` flips flex rows, `align` flips text
// alignment, and marginStart/marginEnd flip physical margins.
import React, { createContext, useContext, useMemo, useState } from 'react';
import { dictionaries, type Language, type Strings } from './strings';

export type { Language };

interface LanguageState {
  language: Language;
  isRTL: boolean;
  /** Active UI dictionary. */
  t: Strings;
  setLanguage: (language: Language) => void;
  /** flexDirection for horizontal rows. */
  row: 'row' | 'row-reverse';
  /** textAlign for start-aligned text. */
  align: 'left' | 'right';
  /** Icon name for "back" chevrons/arrows. */
  backIcon: 'arrow-back' | 'arrow-forward';
  forwardIcon: 'arrow-forward' | 'arrow-back';
  chevronForward: 'chevron-forward' | 'chevron-back';
  marginStart: (value: number) => { marginLeft: number } | { marginRight: number };
  marginEnd: (value: number) => { marginLeft: number } | { marginRight: number };
  paddingStart: (value: number) => { paddingLeft: number } | { paddingRight: number };
  paddingEnd: (value: number) => { paddingLeft: number } | { paddingRight: number };
  /** Absolute position offset from the start edge (FAB, badges). */
  startEdge: (value: number) => { left: number } | { right: number };
  endEdge: (value: number) => { left: number } | { right: number };
}

const LanguageContext = createContext<LanguageState | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const value = useMemo<LanguageState>(() => {
    const isRTL = language === 'ar';
    return {
      language,
      isRTL,
      t: dictionaries[language],
      setLanguage,
      row: isRTL ? 'row-reverse' : 'row',
      align: isRTL ? 'right' : 'left',
      backIcon: isRTL ? 'arrow-forward' : 'arrow-back',
      forwardIcon: isRTL ? 'arrow-back' : 'arrow-forward',
      chevronForward: isRTL ? 'chevron-back' : 'chevron-forward',
      marginStart: (v) => (isRTL ? { marginRight: v } : { marginLeft: v }),
      marginEnd: (v) => (isRTL ? { marginLeft: v } : { marginRight: v }),
      paddingStart: (v) => (isRTL ? { paddingRight: v } : { paddingLeft: v }),
      paddingEnd: (v) => (isRTL ? { paddingLeft: v } : { paddingRight: v }),
      startEdge: (v) => (isRTL ? { right: v } : { left: v }),
      endEdge: (v) => (isRTL ? { left: v } : { right: v }),
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageState {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}

/** Translate a mock contact status string for display. */
export function statusLabel(status: string, t: Strings): string {
  switch (status) {
    case 'online':
      return t.online;
    case 'last seen recently':
      return t.lastSeenRecently;
    case 'last seen 2 hours ago':
      return t.lastSeen2Hours;
    case 'last seen yesterday':
      return t.lastSeenYesterday;
    default:
      return status;
  }
}
