import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { OopTab, StructuredTab } from '../data/diagrams'

type NavigationContextValue = {
  structuredTab: StructuredTab
  setStructuredTab: (tab: StructuredTab) => void
  oopTab: OopTab
  setOopTab: (tab: OopTab) => void
}

const NavigationContext = createContext<NavigationContextValue | null>(null)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [structuredTab, setStructuredTab] = useState<StructuredTab>('ambiental')
  const [oopTab, setOopTab] = useState<OopTab>('casos-uso')

  const value = useMemo(
    () => ({ structuredTab, setStructuredTab, oopTab, setOopTab }),
    [structuredTab, oopTab],
  )

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}

export function useNavigation(): NavigationContextValue {
  const value = useContext(NavigationContext)
  if (!value) throw new Error('useNavigation must be used inside NavigationProvider')
  return value
}
