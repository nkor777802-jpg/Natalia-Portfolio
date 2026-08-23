import { Phone, Send } from 'lucide-react'
import { site } from '@/data/site'

export function Contacts() {
  return (
    <section className="band" id="contacts">
      <div className="container contacts-wrap">
        <div className="contact-card glass" data-reveal="left">
          <h2 className="section-title">{site.offerTitle}</h2>
          <p className="section-lead">{site.offerText}</p>
          <p className="section-lead">{site.offerExtra}</p>
        </div>
        <div className="contact-aside glass" data-reveal="right">
          <p className="contact-name">{site.name}</p>
          <div className="contact-list">
            <a href={site.phoneHref}>
              <Phone size={18} />
              {site.phone}
            </a>
            <a href={site.telegramHref} target="_blank" rel="noopener noreferrer">
              <Send size={18} />
              {site.telegram}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
