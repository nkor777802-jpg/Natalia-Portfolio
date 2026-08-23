import { useCallback, useMemo, useState } from 'react'
import { About } from '@/components/About'
import { Business } from '@/components/Business'
import { CaseOverlay } from '@/components/CaseOverlay'
import { Clients } from '@/components/Clients'
import { Finale } from '@/components/Finale'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { People } from '@/components/People'
import { SceneBackground } from '@/components/SceneBackground'
import { CaseOverlayContext } from '@/hooks/useCaseOverlay'
import { usePointerGlow } from '@/hooks/usePointerGlow'
import { useReveal } from '@/hooks/useReveal'

export default function App() {
  const [activeId, setActiveId] = useState<string | null>(null)
  useReveal()
  usePointerGlow()

  const open = useCallback((id: string) => setActiveId(id), [])
  const close = useCallback(() => setActiveId(null), [])
  const overlay = useMemo(() => ({ open, close, activeId }), [open, close, activeId])

  return (
    <CaseOverlayContext.Provider value={overlay}>
      <div className="page">
        <SceneBackground />
        <div className="pointer-glow" id="pointer-glow" />
        <Header />
        <main>
          <Hero />
          <About />
          <Business />
          <People />
          <Clients />
          <Finale />
        </main>
        <Footer />
        <CaseOverlay />
      </div>
    </CaseOverlayContext.Provider>
  )
}
