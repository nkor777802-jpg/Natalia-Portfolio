import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

export function SceneBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reduced) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.4,
      s: Math.random() * 0.12 + 0.03,
      a: Math.random() * 0.45 + 0.12,
    }))

    let raf = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.y -= p.s / 400
        if (p.y < 0) p.y = 1
        ctx.beginPath()
        ctx.fillStyle = `rgba(186, 210, 255, ${p.a})`
        ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r, 0, Math.PI * 2)
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return (
    <div className="scene" aria-hidden="true">
      <div className="scene-grid" />
      <div className="scene-line" />
      <div className="scene-line" />
      <div className="scene-line" />
      <div className="scene-orb blue" />
      <div className="scene-orb orange" />
      <canvas ref={canvasRef} className="scene-particles" />
    </div>
  )
}
