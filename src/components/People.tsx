import hrAndroidHome from '@/assets/projects/hr-interview/android-home.png'
import { projects } from '@/data/projects'
import { useCaseOverlay } from '@/hooks/useCaseOverlay'

export function People() {
  const { open } = useCaseOverlay()
  const people = projects.find((item) => item.id === 'vspominayka')
  const hr = projects.find((item) => item.id === 'hr-interview')
  if (!people || !hr) return null

  return (
    <section className="screen screen-people sheet" id="people">
      <div className="container">
        <p className="section-kicker" data-reveal>
          04 — Для людей
        </p>
        <h2 className="section-title" data-reveal>
          От личной потребности до профессионального инструмента
        </h2>
        <div className="people-layout">
          <article className="people-card is-memory" data-reveal="left">
            <p className="people-label">Создано для мамы</p>
            <h3>{people.title}</h3>
            <div className="people-stage">
              <div className="people-stage-glow" aria-hidden="true" />
              <figure className="people-laptop">
                <img src={people.images.primary} alt="Интерфейс «А помнишь…» на компьютере" />
              </figure>
              <figure className="people-phone">
                <img src={people.images.secondary} alt="Интерфейс «А помнишь…» на телефоне" />
              </figure>
            </div>
            <p className="people-caption">Адаптивный веб-проект • Desktop + Mobile</p>
            <p className="people-lead">
              Цифровое пространство для повседневных задач, воспоминаний и полезных функций. В проект также включены
              игры и задания, поддерживающие память и познавательную активность людей зрелого возраста. Создано из
              реальной личной потребности.
            </p>
            <p className="people-facts">
              <span>2 дня</span>
              <span>Desktop + Mobile</span>
              <span>Реальная пользовательская задача</span>
            </p>
            <div className="people-card-actions">
              <a className="btn btn-hero" href={people.links?.[0]?.href} target="_blank" rel="noopener noreferrer">
                Посмотреть приложение
              </a>
            </div>
          </article>

          <article className="people-card is-hr" data-reveal="right">
            <p className="people-label">1 день</p>
            <h3>{hr.title}</h3>
            <div className="people-stage">
              <div className="people-stage-glow" aria-hidden="true" />
              <figure className="people-laptop">
                <img src={hr.images.primary} alt="Веб-демо HR Interview" />
              </figure>
              <figure className="people-phone">
                <img src={hrAndroidHome} alt="Главный экран Android-приложения HR Interview" />
              </figure>
            </div>
            <p className="people-caption">Android-приложение + веб-демонстрация</p>
            <p className="people-lead">
              Инструмент для проведения структурированного HR-интервью с вопросами, заметками и итоговым заключением.
            </p>
            <p className="people-facts">
              <span>1 день от задачи до приложения</span>
              <span>Android + Web</span>
              <span>Структурированное интервью</span>
            </p>
            <div className="people-card-actions">
              {hr.links?.[0] ? (
                <a
                  className="btn btn-hero"
                  href={hr.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Веб-демо
                </a>
              ) : null}
              {hr.links?.[1] ? (
                <a className="btn btn-hero" href={hr.links[1].href} download>
                  Скачать на телефон
                </a>
              ) : null}
              <button className="btn btn-ghost" type="button" onClick={() => open(hr.id)}>
                Смотреть кейс
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
