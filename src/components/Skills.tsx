import { skillGroups } from '@/data/skills'

export function Skills() {
  return (
    <div className="block">
      <p className="section-kicker" data-reveal>
        Навыки
      </p>
      <h2 className="section-title" data-reveal>
        Навыки и инструменты
      </h2>
      <div className="craft-grid">
        {skillGroups.map((group, index) => (
          <article
            key={group.title}
            className="skill-card glass"
            data-reveal
            data-delay={String(index + 1)}
          >
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}
