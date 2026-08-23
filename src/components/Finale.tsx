import { Phone, Send } from 'lucide-react'
import { site } from '@/data/site'
import { timeline } from '@/data/timeline'

export function Finale() {
  return (
    <section className="screen screen-finale sheet" id="contacts">
      <div className="container">
        <p className="section-kicker" data-reveal>
          Скорость
        </p>
        <h2 className="section-title" data-reveal>
          {timeline.title}
        </h2>
        <ol className="finale-scale" data-reveal aria-label="Сроки от идеи до работающего результата">
          {timeline.items.map((item) => (
            <li key={item.time}>
              <i aria-hidden="true" />
              <strong>{item.time}</strong>
              <span>{item.title}</span>
            </li>
          ))}
        </ol>
        <div className="finale-cta">
          <div className="finale-offer" data-reveal="left">
            <h2>{site.offerTitle}</h2>
            <p>{site.offerText}</p>
          </div>
          <div className="finale-contacts" data-reveal="right">
            <p className="finale-mark">Связаться</p>
            <p className="finale-name">{site.name}</p>
            <div className="finale-links">
              <a href={site.phoneHref}>
                <Phone size={16} />
                {site.phone}
              </a>
              <a href={site.telegramHref} target="_blank" rel="noopener noreferrer">
                <Send size={16} />
                {site.telegram}
              </a>
            </div>
          </div>
        </div>
        <div className="finale-end" aria-hidden="true" />
      </div>
    </section>
  )
}
