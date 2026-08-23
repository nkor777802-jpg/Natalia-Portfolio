import { useEffect } from 'react'
import { X } from 'lucide-react'
import { projects } from '@/data/projects'
import { DevicePreview } from './DevicePreview'
import { Metric } from './Metric'
import { ProcessChain } from './ProcessChain'
import { StatusBadge } from './StatusBadge'
import { useCaseOverlay } from '@/hooks/useCaseOverlay'
import { PlatformScreens } from './PlatformScreens'

function LearningCase() {
  const project = projects.find((item) => item.id === 'learning-platform')
  if (!project?.case) return null
  const details = project.case

  return (
    <>
      <div className="case-hero">
        <div>
          <StatusBadge status={project.status} label={project.statusLabel} />
          <h2>{project.title}</h2>
          <p className="project-sub">{project.subtitle}</p>
        </div>
        <div className="metric-row">
          {project.metrics?.map((item) => (
            <Metric key={item.label} value={item.value} label={item.label} />
          ))}
        </div>
      </div>

      <div className="platform-visual" aria-hidden="true">
        <strong>Обучающая платформа</strong>
        <span>Первые работающие страницы • разработка и тестирование</span>
      </div>

      <section className="case-block">
        <h3>Задача</h3>
        <ProcessChain
          steps={[
            'Обучение',
            'Проверка знаний',
            'Аттестация',
            'Подтверждение квалификации',
            'Повышение разряда',
            'Переобучение / смежная профессия',
          ]}
        />
      </section>

      <section className="case-block">
        <h3>Как устроена система</h3>
        <div className="system-map">
          <div className="system-core">Обучающая платформа</div>
          <div className="system-roles">
            {details.roles?.map((role) => (
              <span key={role}>{role}</span>
            ))}
          </div>
          <div className="system-modules">
            {[
              'Учебные материалы',
              'Тестирование',
              'Аттестация',
              'Банки вопросов',
              'Технологические маршруты',
              'Производственные справочники',
              'Игры',
              'Тренажёры',
            ].map((item) => (
              <article key={item}>{item}</article>
            ))}
          </div>
        </div>
      </section>

      <PlatformScreens />

      <section className="case-block case-play">
        <h3>Учиться — не значит листать методичку</h3>
        <p>{details.highlightText}</p>
        <div className="play-tiles">
          <article>
            <strong>Игровые задания</strong>
            <span>Профессиональные знания в интерактивном формате</span>
          </article>
          <article>
            <strong>Тренажёры</strong>
            <span>Практика рабочих сценариев, а не чтение методички</span>
          </article>
          <article>
            <strong>Производственные сценарии</strong>
            <span>Обучение на задачах реальной среды предприятия</span>
          </article>
        </div>
      </section>

      <div className="case-meta">
        <div>
          <h3>Моя роль</h3>
          <p>{details.role.join(' • ')}</p>
        </div>
        <div>
          <h3>AI и инструменты</h3>
          <p>{details.tools.join(' • ')}</p>
        </div>
      </div>
    </>
  )
}

function GenericCase({ id }: { id: string }) {
  const project = projects.find((item) => item.id === id)
  if (!project?.case) return null
  const details = project.case
  const href = project.links?.[0]?.href

  return (
    <>
      <div className="case-hero">
        <div>
          <StatusBadge status={project.status} label={project.statusLabel} />
          <h2>{project.title}</h2>
          <p className="project-sub">{project.subtitle}</p>
          <p className="section-lead">{details.timingNote}</p>
        </div>
        {project.metrics?.length ? (
          <div className="metric-row">
            {project.metrics.map((item) => (
              <Metric key={item.label} value={item.value} label={item.label} />
            ))}
          </div>
        ) : null}
      </div>

      {project.preview !== 'none' && project.images.primary ? (
        <DevicePreview
          kind={project.preview}
          src={project.images.primary}
          secondary={project.images.secondary}
          alt={`Демонстрация проекта ${project.title}`}
          href={href}
          caption={project.caption}
        />
      ) : null}

      <div className="case-grid">
        <div>
          <h3>Задача</h3>
          <p>{details.task}</p>
          <h3>Решение</h3>
          <p>{details.solution}</p>
        </div>
        <div>
          <h3>Моя роль</h3>
          <p>{details.role.join(' • ')}</p>
          <h3>AI и инструменты</h3>
          <p>{details.tools.join(' • ')}</p>
        </div>
      </div>
      <ProcessChain steps={details.process} />
      {project.links?.map((link) => (
        <a
          key={link.href}
          className="btn btn-hero"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          {...(link.download ? { download: true } : {})}
        >
          {link.label}
        </a>
      ))}
    </>
  )
}

export function CaseOverlay() {
  const { activeId, close } = useCaseOverlay()
  const project = projects.find((item) => item.id === activeId)

  useEffect(() => {
    if (!activeId) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const y = window.scrollY
    const html = document.documentElement
    const previousOverflow = document.body.style.overflow
    const previousBehavior = html.style.scrollBehavior
    document.body.style.overflow = 'hidden'
    html.style.scrollBehavior = 'auto'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.scrollTo(0, y)
      html.style.scrollBehavior = previousBehavior
      window.removeEventListener('keydown', onKey)
    }
  }, [activeId, close])

  if (!activeId || !project) return null

  return (
    <div className="case-overlay" role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="case-overlay-panel">
        <button className="case-close" type="button" onClick={close}>
          <X size={18} />
          Закрыть кейс
        </button>
        {activeId === 'learning-platform' ? <LearningCase /> : <GenericCase id={activeId} />}
      </div>
    </div>
  )
}
