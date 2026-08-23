import { ArrowUpRight } from 'lucide-react'
import { type Project } from '@/data/projects'
import { DevicePreview } from './DevicePreview'
import { Metric } from './Metric'
import { ProcessChain } from './ProcessChain'
import { StatusBadge } from './StatusBadge'

function Field({ title, children }: { title: string; children: string }) {
  return (
    <div className="case-field">
      <h4>{title}</h4>
      <p>{children}</p>
    </div>
  )
}

export function ProjectCase({ project }: { project: Project }) {
  const details = project.case
  if (!details) return null

  const href = project.links?.[0]?.href

  return (
    <article className={`project-case glass is-${project.scale}`} id={`case-${project.id}`}>
      <div className="case-head">
        <div>
          <StatusBadge status={project.status} label={project.statusLabel} />
          <h3>{project.title}</h3>
          <p className="project-sub">{project.subtitle}</p>
        </div>
        {project.metrics?.length ? (
          <div className="metric-row">
            {project.metrics.map((item) => (
              <Metric key={item.label} value={item.value} label={item.label} />
            ))}
          </div>
        ) : (
          <p className="project-timing">{project.timing}</p>
        )}
      </div>

      <div className="case-grid">
        <div className="case-copy">
          <Field title="Задача">{details.task}</Field>
          <Field title="Контекст">{details.context}</Field>
          <Field title="Решение">{details.solution}</Field>
          <Field title="Результат">{details.result}</Field>
        </div>
        <div className="case-side">
          <div className="case-field">
            <h4>Срок до первого результата</h4>
            <p>{details.timingNote}</p>
          </div>
          <div className="case-field">
            <h4>Текущий статус</h4>
            <p>{details.statusText}</p>
          </div>
          {details.scale ? (
            <div className="case-field">
              <h4>Масштаб</h4>
              <p>{details.scale}</p>
            </div>
          ) : null}
          <div className="case-field">
            <h4>Моя роль</h4>
            <div className="chip-row">
              {details.role.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
          <div className="case-field">
            <h4>AI и инструменты</h4>
            <div className="chip-row">
              {details.tools.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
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

      {project.images.gallery?.length ? (
        <div className="case-gallery">
          {project.images.gallery.map((src, index) => (
            <figure key={src}>
              <img src={src} alt={`Дополнительный экран проекта ${project.title} ${index + 1}`} />
            </figure>
          ))}
        </div>
      ) : null}

      {details.modules?.length ? (
        <div className="case-field">
          <h4>Что входит в систему</h4>
          <div className="chip-row">
            {details.modules.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      ) : null}

      {details.roles?.length ? (
        <div className="case-field">
          <h4>Роли пользователей</h4>
          <div className="chip-row">
            {details.roles.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      ) : null}

      {project.features?.length ? (
        <div className="case-field">
          <h4>Что реализовано</h4>
          <div className="chip-row">
            {(details.implemented.length ? details.implemented : project.features).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      ) : null}

      <ProcessChain steps={details.process} />

      {details.highlightTitle ? (
        <div className="case-highlight">
          <h4>{details.highlightTitle}</h4>
          <p>{details.highlightText}</p>
          {project.id === 'learning-platform' ? (
            <div className="chip-row">
              <span>игровые задания</span>
              <span>тренажёры</span>
              <span>производственные сценарии</span>
            </div>
          ) : null}
        </div>
      ) : null}

      {project.links?.length ? (
        <div className="project-card-actions">
          {project.links.map((link) => (
            <a
              key={link.href}
              className="btn btn-primary"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              {...(link.download ? { download: true } : {})}
            >
              {link.label}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      ) : null}
    </article>
  )
}
