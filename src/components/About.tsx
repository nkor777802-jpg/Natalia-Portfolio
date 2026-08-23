import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Cpu, DraftingCompass, Eye, FlaskConical, Waypoints } from 'lucide-react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const approachNodes = [
  { n: '01', title: 'Вижу проблему', text: 'Где теряются время и ресурсы', Icon: Eye, x: 4, y: 13, side: 'right' },
  { n: '02', title: 'Понимаю процесс', text: 'Как всё работает на самом деле', Icon: Waypoints, x: 20, y: 31, side: 'right' },
  { n: '03', title: 'Проектирую решение', text: 'Убираю лишнее, оставляю нужное', Icon: DraftingCompass, x: 36, y: 48, side: 'right' },
  { n: '04', title: 'Создаю с AI', text: 'Быстро собираю рабочую версию', Icon: Cpu, x: 50, y: 63, side: 'right' },
  { n: '05', title: 'Проверяю на практике', text: 'Работает ли это для людей и бизнеса', Icon: FlaskConical, x: 28, y: 76, side: 'left' },
]

type Point = [number, number]
type Box = { left: number; top: number; right: number; bottom: number }

function inflate(box: DOMRect, pad: number): Box {
  return {
    left: box.left - pad,
    top: box.top - pad,
    right: box.right + pad,
    bottom: box.bottom + pad,
  }
}

function pointInBox(x: number, y: number, box: Box) {
  return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom
}

function pathHits(d: string, boxes: Box[]) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', d)
  const length = path.getTotalLength()
  if (length < 2) return false

  for (let i = 1; i < 24; i += 1) {
    const point = path.getPointAtLength((length * i) / 24)
    if (boxes.some((box) => pointInBox(point.x, point.y, box))) return true
  }

  return false
}

const ICON_R = 17
const ARROW_GAP = 10

function arrowHeadPath(d: string) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', d)
  const length = path.getTotalLength()
  if (length < 8) return ''

  const tip = path.getPointAtLength(length)
  const back = path.getPointAtLength(Math.max(0, length - 14))
  const angle = Math.atan2(tip.y - back.y, tip.x - back.x)
  const size = 12
  const wing = 0.48
  const leftX = tip.x - size * Math.cos(angle - wing)
  const leftY = tip.y - size * Math.sin(angle - wing)
  const rightX = tip.x - size * Math.cos(angle + wing)
  const rightY = tip.y - size * Math.sin(angle + wing)

  return `M ${leftX.toFixed(1)} ${leftY.toFixed(1)} L ${tip.x.toFixed(1)} ${tip.y.toFixed(1)} L ${rightX.toFixed(1)} ${rightY.toFixed(1)} Z`
}

function segmentArrow(start: Point, end: Point, startCopy: Box | null, _endCopy: Box | null, avoid: Box[]) {
  const sx = start[0]
  const sy = start[1] + ICON_R + ARROW_GAP
  const ex = end[0]
  const ey = end[1] - ICON_R - ARROW_GAP
  const goingRight = ex >= sx
  const drop = startCopy ? Math.max(22, startCopy.bottom - sy + 10) : 24
  const arrive = goingRight ? -42 : 42
  const midX = (sx + ex) / 2
  const midY = (sy + ey) / 2

  const candidates = [
    `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${sx.toFixed(1)} ${(sy + drop).toFixed(1)}, ${(ex + arrive).toFixed(1)} ${ey.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${sx.toFixed(1)} ${(sy + drop + 10).toFixed(1)}, ${(ex + arrive * 0.6).toFixed(1)} ${(ey - 4).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(midX + (goingRight ? -24 : 24)).toFixed(1)} ${midY.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
    `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${sx.toFixed(1)} ${(sy + drop).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
  ]

  for (const d of candidates) {
    if (!pathHits(d, avoid)) return d
  }

  return candidates[0]
}

export function About() {
  const reduced = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const orbitRef = useRef<HTMLOListElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const wasInView = useRef(false)
  const [active, setActive] = useState(false)
  const [playId, setPlayId] = useState(0)
  const [line1, setLine1] = useState('')
  const [line2, setLine2] = useState('')
  const [caret, setCaret] = useState<'line1' | 'line2' | null>(null)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    if (reduced) {
      setActive(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const ratio = entry.intersectionRatio
        if (ratio >= 0.65) {
          if (!wasInView.current) {
            wasInView.current = true
            setPlayId((id) => id + 1)
            setActive(true)
          }
        } else if (ratio < 0.22 && wasInView.current) {
          wasInView.current = false
          setActive(false)
        }
      },
      { threshold: [0, 0.22, 0.65, 0.7] },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced])

  useEffect(() => {
    const first = 'Я не разработчик.'
    const second = 'И в этом моё преимущество.'

    if (reduced) {
      setLine1(first)
      setLine2(second)
      setCaret(null)
      return
    }

    if (!active) {
      setLine1('')
      setLine2('')
      setCaret(null)
      return
    }

    let cancelled = false
    let timer = 0
    const CHAR_MS = 40
    const PAUSE_MS = 420
    setLine1('')
    setLine2('')
    setCaret('line1')

    const wait = (ms: number) =>
      new Promise((resolve) => {
        timer = window.setTimeout(resolve, ms)
      })

    const run = async () => {
      for (let i = 1; i <= first.length; i += 1) {
        await wait(CHAR_MS)
        if (cancelled) return
        setLine1(first.slice(0, i))
      }
      await wait(PAUSE_MS)
      if (cancelled) return
      setCaret('line2')
      for (let i = 1; i <= second.length; i += 1) {
        await wait(CHAR_MS)
        if (cancelled) return
        setLine2(second.slice(0, i))
      }
      await wait(260)
      if (cancelled) return
      setCaret(null)
    }

    run()
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [active, playId, reduced])

  useLayoutEffect(() => {
    const list = orbitRef.current
    const svg = svgRef.current
    if (!list || !svg) return

    const draw = () => {
      const width = list.clientWidth
      const height = list.clientHeight
      if (width < 2 || height < 2) return

      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)

      const listRect = list.getBoundingClientRect()
      const nodes = Array.from(list.querySelectorAll('.approach-node'))
      const points = nodes.map((node) => {
        const icon = node.querySelector('.approach-node-icon')
        const rect = icon?.getBoundingClientRect()
        if (!rect) return [0, 0] as Point
        return [rect.left - listRect.left + rect.width / 2, rect.top - listRect.top + rect.height / 2] as Point
      })

      const boxes = nodes.map((node) => {
        const copy = node.querySelector('.approach-node-copy')
        const icon = node.querySelector('.approach-node-icon')
        return {
          copy: copy ? inflate(copy.getBoundingClientRect(), 6) : null,
          icon: icon ? inflate(icon.getBoundingClientRect(), 3) : null,
        }
      })

      const toLocal = (box: Box | null): Box | null => {
        if (!box) return null
        return {
          left: box.left - listRect.left,
          top: box.top - listRect.top,
          right: box.right - listRect.left,
          bottom: box.bottom - listRect.top,
        }
      }

      const glows = svg.querySelectorAll('.approach-arrow-glow')
      const lines = svg.querySelectorAll('.approach-arrow-line')
      const heads = svg.querySelectorAll('.approach-arrow-head')

      for (let i = 0; i < 4; i += 1) {
        const avoid = boxes
          .flatMap((box, index) => {
            if (index === i || index === i + 1) return [toLocal(box.copy), toLocal(box.icon)]
            return [toLocal(box.copy), toLocal(box.icon)]
          })
          .filter((box): box is Box => Boolean(box))

        const d = segmentArrow(points[i], points[i + 1], toLocal(boxes[i].copy), toLocal(boxes[i + 1].copy), avoid)
        glows[i]?.setAttribute('d', d)
        lines[i]?.setAttribute('d', d)
        heads[i]?.setAttribute('d', arrowHeadPath(d))
      }
    }

    const frame = requestAnimationFrame(draw)
    const observer = new ResizeObserver(draw)
    observer.observe(list)
    window.addEventListener('resize', draw)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', draw)
    }
  }, [])

  return (
    <section
      className={`screen screen-approach sheet${active ? ' is-active' : ''}`}
      id="about"
      ref={sectionRef}
    >
      <div className="container approach-layout">
        <div className="approach-copy">
          <p className="section-kicker">Подход</p>
          <h2 className="approach-title" aria-label="Я не разработчик. И в этом моё преимущество.">
            <span className="approach-title-sizer" aria-hidden="true">
              Я не разработчик.
              <span className="is-advantage">И в этом моё преимущество.</span>
            </span>
            <span className="approach-title-typed" aria-hidden="true">
              {line1}
              {caret === 'line1' ? <i className="approach-caret" /> : null}
              {line2 || caret === 'line2' ? (
                <span className="is-advantage">
                  {line2}
                  {caret === 'line2' ? <i className="approach-caret" /> : null}
                </span>
              ) : null}
            </span>
          </h2>
          <p className="approach-lead">
            Я начинаю не с кода, а с реальной задачи.
            <br />
            Понимаю процесс, нахожу узкое место и только потом выбираю цифровое решение.
          </p>
          <p className="approach-accent">Управленческий опыт + понимание реальных процессов + AI</p>
          <p className="approach-role">HR-директор производственной группы компаний</p>
        </div>

        <ol className="approach-orbit" ref={orbitRef} aria-label="Путь от проблемы к проверке на практике">
          <svg className="approach-svg" ref={svgRef} aria-hidden="true">
            <defs>
              <marker
                id="approach-head"
                viewBox="0 0 10 10"
                markerWidth="8"
                markerHeight="8"
                refX="8"
                refY="5"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M1 1.4 L8.6 5 L1 8.6 Z" fill="#e8833a" />
              </marker>
            </defs>
            {[0, 1, 2, 3].map((index) => (
              <g key={index} className="approach-arrow" style={{ '--i': index } as React.CSSProperties}>
                <path className="approach-arrow-glow" pathLength="1" />
                <path className="approach-arrow-line" pathLength="1" markerEnd="url(#approach-head)" />
                <path className="approach-arrow-head" />
              </g>
            ))}
          </svg>
          {approachNodes.map((step, index) => (
            <li
              key={step.n}
              className={`approach-node is-${step.side}`}
              style={{ '--x': step.x, '--y': step.y, '--i': index } as React.CSSProperties}
            >
              <span className="approach-node-icon">
                <step.Icon size={18} aria-hidden="true" />
              </span>
              <div className="approach-node-copy">
                <b>{step.n}</b>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </div>
            </li>
          ))}
        </ol>

        <p className="approach-closing">
          <i />
          Не код ради кода. Цифровой инструмент ради результата.
        </p>
      </div>
    </section>
  )
}
