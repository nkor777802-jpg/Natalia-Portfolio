import { timeline } from '@/data/timeline'

export function Timeline() {
  return (
    <section className="band" id="timeline">
      <div className="container">
        <p className="section-kicker" data-reveal>
          Скорость
        </p>
        <h2 className="section-title" data-reveal>
          {timeline.title}
        </h2>
        <div className="timeline" data-reveal>
          {timeline.items.map((item) => (
            <article key={item.time} className="timeline-item glass">
              <strong>{item.time}</strong>
              <p>{item.title}</p>
            </article>
          ))}
        </div>
        <p className="section-lead" data-reveal>
          {timeline.note}
        </p>
      </div>
    </section>
  )
}
