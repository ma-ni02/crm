import { createContext, useContext, useState } from 'react';

export type DisplayPattern = 'community-only' | 'service-only' | 'service-and-community';

export const PATTERNS: { id: DisplayPattern; label: string }[] = [
  { id: 'community-only', label: 'コミュニティのみ' },
  { id: 'service-only', label: 'サービス販売のみ' },
  { id: 'service-and-community', label: 'サービス販売とコミュニティ' },
];

export const PATTERN_STATUSES: Record<DisplayPattern, string[]> = {
  'community-only': ['事前登録中', '招待中', '招待済', 'コミュニティ利用中', '退会予定', '退会済'],
  'service-only': ['サービス販売購入者', '退会予定', '退会済'],
  'service-and-community': ['事前登録中', 'コミュニティ利用中', '招待中', '招待済', 'サービス販売購入者', '退会予定', '退会済'],
};

type PatternContextType = {
  displayPattern: DisplayPattern;
  setDisplayPattern: (p: DisplayPattern) => void;
};

const PatternContext = createContext<PatternContextType | null>(null);

export function PatternProvider({ children }: { children: React.ReactNode }) {
  const [displayPattern, setDisplayPattern] = useState<DisplayPattern>('community-only');
  return (
    <PatternContext.Provider value={{ displayPattern, setDisplayPattern }}>
      {children}
    </PatternContext.Provider>
  );
}

export function usePattern() {
  const ctx = useContext(PatternContext);
  if (!ctx) throw new Error('usePattern must be used within PatternProvider');
  return ctx;
}
