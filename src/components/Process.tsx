import { processSteps } from '@/data/process'

export function Process() {
  return (
    <div className="block">
      <p className="section-kicker" data-reveal>
        Как я работаю
      </p>
      <h2 className="section-title" data-reveal>
        От задачи до рабочего продукта
      </h2>
      <div className="process-track">
        <span className="process-pulse" aria-hidden="true" />
        {processSteps.map((step, index) => (
          <article
            key={step.title}
            className="process-step glass"
            data-reveal
            data-delay={String((index % 4) + 1)}
          >
            <span className="process-index">0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
