import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export function usePortraitTilt() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || reduced || window.matchMedia('(pointer: coarse)').matches) return

    const move = (event: PointerEvent) => {
      const box = node.getBoundingClientRect()
      const x = ((event.clientX - box.left) / box.width - 0.5) * 10
      const y = ((event.clientY - box.top) / box.height - 0.5) * 8
      node.style.setProperty('--tilt-x', `${x}px`)
      node.style.setProperty('--tilt-y', `${y}px`)
    }

    const reset = () => {
      node.style.setProperty('--tilt-x', '0px')
      node.style.setProperty('--tilt-y', '0px')
    }

    node.addEventListener('pointermove', move)
    node.addEventListener('pointerleave', reset)
    return () => {
      node.removeEventListener('pointermove', move)
      node.removeEventListener('pointerleave', reset)
    }
  }, [reduced])

  return ref
}
