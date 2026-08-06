import { createContext, useContext, type ReactNode } from 'react';
import { useCompanionChat } from '../hooks/useCompanionChat';

type CompanionContextValue = ReturnType<typeof useCompanionChat>;

const CompanionContext = createContext<CompanionContextValue | undefined>(undefined);

export function CompanionProvider({ children }: { children: ReactNode }) {
  const chat = useCompanionChat();
  return <CompanionContext.Provider value={chat}>{children}</CompanionContext.Provider>;
}

export function useCompanion(): CompanionContextValue {
  const ctx = useContext(CompanionContext);
  if (!ctx) throw new Error('useCompanion must be used within a CompanionProvider');
  return ctx;
}
