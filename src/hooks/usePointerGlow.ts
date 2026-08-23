import { useEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export function usePointerGlow() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const glow = document.getElementById('pointer-glow')
    if (!glow || reduced || window.matchMedia('(pointer: coarse)').matches) {
      glow?.classList.add('is-hidden')
      return
    }

    const move = (event: PointerEvent) => {
      glow.style.setProperty('--x', `${event.clientX}px`)
      glow.style.setProperty('--y', `${event.clientY}px`)
    }

    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced])
}
