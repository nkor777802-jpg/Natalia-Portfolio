import { createContext, useContext } from 'react'

export const CaseOverlayContext = createContext<{
  open: (id: string) => void
  close: () => void
  activeId: string | null
} | null>(null)

export function useCaseOverlay() {
  const value = useContext(CaseOverlayContext)
  if (!value) {
    throw new Error('useCaseOverlay must be used inside CaseOverlayContext')
  }
  return value
}
