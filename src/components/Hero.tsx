import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowDownRight,
  BookHeart,
  Bot,
  Briefcase,
  Cpu,
  DraftingCompass,
  FlaskConical,
  GraduationCap,
  Layers,
  Search,
  Smartphone,
  Sparkles,
  Table2,
  Target,
  Users,
  Waypoints,
} from 'lucide-react'
import portrait from '@/assets/natalia/portrait.png'
import { goToSheet } from '@/components/Header'
import { heroDirections } from '@/data/site'
import { usePortraitTilt } from '@/hooks/usePortraitTilt'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

function curveThrough(points: Array<[number, number]>) {
  if (points.length < 2) return ''

  let d = `M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(0, i - 1)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(points.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 5
    const c1y = p1[1] + (p2[1] - p0[1]) / 5
    const c2x = p2[0] - (p3[0] - p1[0]) / 5
    const c2y = p2[1] - (p3[1] - p1[1]) / 5
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`
  }

  return d
}


const headlineParts = [
  { text: 'Нахожу задачу, проектирую решение и с помощью ', accent: false },
  { text: 'AI', accent: true },
  { text: ' и вайб-кодинга превращаю идею в ', accent: false },
  { text: 'работающий цифровой продукт', accent: true },
  { text: '.', accent: false },
] as const

const headlineFull = headlineParts.reduce((sum, part) => sum + part.text.length, 0)

function renderHeadline(count: number) {
  let left = count
  const nodes: ReactNode[] = []
  headlineParts.forEach((part, index) => {
    if (left <= 0) return
    const take = Math.min(part.text.length, left)
    const slice = part.text.slice(0, take)
    nodes.push(part.accent ? <span key={index} className="hero-accent">{slice}</span> : slice)
    left -= take
  })
  return nodes
}

const directionIcons = [Briefcase, Users, Target]

const processSteps = [
  { title: 'Задача', text: 'Вижу проблему', Icon: Target },
  { title: 'Анализ', text: 'Изучаю контекст', Icon: Search },
  { title: 'Логика', text: 'Выстраиваю логику', Icon: Waypoints },
  { title: 'Проектирование', text: 'Проектирую решение', Icon: DraftingCompass },
  { title: 'AI + вайб-кодинг', text: 'Создаю с AI', Icon: Cpu },
  { title: 'Прототип', text: 'Собираю прототип', Icon: Layers },
  { title: 'Тестирование', text: 'Проверяю на практике', Icon: FlaskConical },
  { title: 'Результат', text: 'Работающий продукт', Icon: Sparkles },
]

const speedItems = [
  {
    time: '≈ 1 час',
    title: 'AI-ассистент',
    text: 'Специализированный ассистент под задачу',
    Icon: Bot,
  },
  {
    time: '3 часа',
    title: '«Не беси Excel»',
    text: 'HTML-помощник по формулам и приёмам Excel',
    Icon: Table2,
  },
  {
    time: '1 день',
    title: 'HR Interview',
    text: 'Приложение для структурированного HR-интервью',
    Icon: Smartphone,
  },
  {
    time: '2 дня',
    title: '«А помнишь…»',
    text: 'Адаптивный веб-проект для старшего поколения',
    Icon: BookHeart,
  },
  {
    time: '≈ 1 неделя',
    title: 'Первые работающие страницы платформы',
    text: '',
    Icon: GraduationCap,
  },
]

export function Hero() {
  const reduced = usePrefersReducedMotion()
  const stageRef = usePortraitTilt()
  const sectionRef = useRef<HTMLElement>(null)
  const processRef = useRef<HTMLOListElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const wasInView = useRef(false)
  const [active, setActive] = useState(false)
  const [playId, setPlayId] = useState(0)
  const [typed, setTyped] = useState(0)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    if (reduced) {
      setActive(true)
      setTyped(headlineFull)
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
    if (reduced) {
      setTyped(headlineFull)
      return
    }
    if (!active) {
      setTyped(0)
      return
    }

    let cancelled = false
    let timer = 0
    const CHAR_MS = 32
    setTyped(0)

    const run = async () => {
      for (let i = 1; i <= headlineFull; i += 1) {
        await new Promise<void>((resolve) => {
          timer = window.setTimeout(resolve, CHAR_MS)
        })
        if (cancelled) return
        setTyped(i)
      }
    }

    run()
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [active, playId, reduced])

  useLayoutEffect(() => {
    const list = processRef.current
    const svg = svgRef.current
    const path = pathRef.current
    if (!list || !svg || !path) return

    const draw = () => {
      const width = list.clientWidth
      const height = list.clientHeight
      if (width < 2 || height < 2) return

      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)

      const points = Array.from(list.querySelectorAll('.hero-process-icon'), (icon) => {
        const item = icon.closest('li')
        if (!(icon instanceof HTMLElement) || !(item instanceof HTMLElement)) {
          return [0, 0] as [number, number]
        }

        return [
          item.offsetLeft + icon.offsetLeft + icon.offsetWidth / 2,
          item.offsetTop + icon.offsetTop + icon.offsetHeight / 2,
        ] as [number, number]
      })

      path.setAttribute('d', curveThrough(points))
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
    <section className={`hero sheet${active ? ' is-active' : ''}`} id="hero" ref={sectionRef}>
      <div className="container">
      <div className="hero-main">
        <div className="hero-copy" data-reveal="left">
          <div>
            <h1 aria-label="Нахожу задачу, проектирую решение и с помощью AI и вайб-кодинга превращаю идею в работающий цифровой продукт.">
              <span className="hero-title-sizer" aria-hidden="true">
                Нахожу задачу, проектирую решение и с помощью <span className="hero-accent">AI</span> и вайб-кодинга превращаю идею в{' '}
                <span className="hero-accent">работающий цифровой продукт</span>.
              </span>
              <span className="hero-title-typed" aria-hidden="true">
                {renderHeadline(typed)}
              </span>
            </h1>
            <p className="hero-lead">
              Вижу суть, выстраиваю логику, использую современные инструменты и быстро получаю результат, который решает
              реальные задачи.
            </p>
          </div>
          <div className="hero-mid">
            <div className="hero-directions">
              {heroDirections.map((item, index) => {
                const Icon = directionIcons[index]
                return (
                  <article key={item.title} className="hero-direction">
                    <span className="hero-direction-index">0{index + 1}</span>
                    <Icon size={15} aria-hidden="true" />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </article>
                )
              })}
            </div>
            <div className="hero-actions">
              <a className="btn btn-hero" href="#business" onClick={(event) => goToSheet(event, 'business')}>
                Смотреть проекты
                <ArrowDownRight size={18} />
              </a>
              <a className="btn btn-ghost" href="#about" onClick={(event) => goToSheet(event, 'about')}>
                Обо мне
              </a>
            </div>
          </div>
        </div>

        <div className="hero-photo" ref={stageRef}>
          <img src={portrait} alt="Наталья в деловом костюме" />
        </div>

        <ol className="hero-process" ref={processRef} aria-label="Путь от задачи к результату">
          <svg className="hero-process-svg" ref={svgRef} aria-hidden="true">
            <path ref={pathRef} className="hero-process-path" pathLength="1" />
          </svg>
          {processSteps.map((step) => (
            <li key={step.title}>
              <span className="hero-process-icon">
                <step.Icon size={18} aria-hidden="true" />
              </span>
              <div>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="hero-scale" data-reveal>
        <p className="hero-scale-note">
          Разный масштаб — один принцип: быстро от идеи к работающему результату
        </p>
        <ol>
          {speedItems.map((item) => (
            <li key={item.time}>
              <item.Icon size={14} aria-hidden="true" />
              <strong>{item.time}</strong>
              <b>{item.title}</b>
            </li>
          ))}
        </ol>
      </div>
      </div>
    </section>
  )
}
