import { useMemo, useState } from 'react'
import { assistants, assistantsIntro } from '@/data/assistants'
import { projects } from '@/data/projects'
import { categories, type CategoryId } from '@/data/site'
import { AssistantCard } from './AssistantCard'
import { CategoryNavigation } from './CategoryNavigation'
import { ProcessChain } from './ProcessChain'
import { ProjectCard } from './ProjectCard'
import { ProjectCase } from './ProjectCase'

export function Projects() {
  const [active, setActive] = useState<CategoryId>('all')

  const cards = useMemo(
    () => (active === 'all' ? projects : projects.filter((project) => project.category === active)),
    [active],
  )

  return (
    <>
      <section className="band" id="projects">
        <div className="container">
          <p className="section-kicker" data-reveal>
            Проекты
          </p>
          <h2 className="section-title" data-reveal>
            Решения, которые уже работают
          </h2>
          <div className="category-intro">
            {categories.map((item) => (
              <article key={item.id} className="category-intro-card glass" data-reveal>
                <span>{item.index}</span>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
                {item.note ? <em>{item.note}</em> : null}
              </article>
            ))}
          </div>
          <CategoryNavigation active={active} onChange={setActive} />
          <div className="projects-grid">
            {cards.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="business">
        <div className="container">
          <p className="section-kicker">01 — Бизнес и процессы</p>
          <h2 className="section-title">Автоматизация, обучение и рабочие инструменты</h2>
          <ProjectCase project={projects.find((item) => item.id === 'learning-platform')!} />
          <div className="assistants-block" id="assistants">
            <h3>{assistantsIntro.title}</h3>
            <p>{assistantsIntro.lead}</p>
            <p className="assistants-note">{assistantsIntro.note}</p>
            <div className="assistants-grid">
              {assistants.map((item) => (
                <AssistantCard key={item.id} title={item.title} text={item.text} />
              ))}
            </div>
            <ProcessChain steps={assistantsIntro.process} />
          </div>
          <ProjectCase project={projects.find((item) => item.id === 'hr-interview')!} />
        </div>
      </section>

      <section className="band" id="people">
        <div className="container">
          <p className="section-kicker">02 — Проекты для людей</p>
          <h2 className="section-title">Сначала — человек. Потом — технология.</h2>
          <ProjectCase project={projects.find((item) => item.id === 'vspominayka')!} />
        </div>
      </section>

      <section className="band" id="clients">
        <div className="container">
          <p className="section-kicker">03 — Проекты для заказчиков</p>
          <h2 className="section-title">От запроса клиента до цифрового решения</h2>
          <ProjectCase project={projects.find((item) => item.id === 'robotics-site')!} />
        </div>
      </section>
    </>
  )
}
