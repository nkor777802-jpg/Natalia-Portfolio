import { ArrowUpRight } from 'lucide-react'
import { type Project } from '@/data/projects'
import { DevicePreview } from './DevicePreview'
import { StatusBadge } from './StatusBadge'

export function ProjectCard({ project }: { project: Project }) {
  const href = project.links?.[0]?.href

  return (
    <article className={`project-card glass is-${project.scale}`}>
      <div className="project-card-top">
        <StatusBadge status={project.status} label={project.statusLabel} />
        <span className="project-timing">{project.timing}</span>
      </div>
      <h3>{project.title}</h3>
      <p className="project-sub">{project.subtitle}</p>
      <p className="project-value">{project.value}</p>
      {project.preview !== 'none' && project.images.primary ? (
        <DevicePreview
          kind={project.preview}
          src={project.images.primary}
          secondary={project.images.secondary}
          alt={`Интерфейс проекта ${project.title}`}
          href={href}
          caption={project.caption}
        />
      ) : null}
      <div className="project-card-actions">
        {project.scale !== 'mini' ? (
          <a className="btn btn-ghost" href={`#case-${project.id}`}>
            Смотреть кейс
          </a>
        ) : null}
        {project.links?.map((link) => (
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
    </article>
  )
}
