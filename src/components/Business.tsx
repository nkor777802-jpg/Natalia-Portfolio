import { projects } from '@/data/projects'
import { Metric } from './Metric'
import { StatusBadge } from './StatusBadge'
import { useCaseOverlay } from '@/hooks/useCaseOverlay'

const excelProjectHref = `${import.meta.env.BASE_URL}projects/ne-besi-excel/index.html`

const assistantTags = [
  'тестирование персонала',
  'должностные инструкции',
  'HR-документы',
  'поздравительные документы',
]

export function Business() {
  const { open } = useCaseOverlay()
  const flagship = projects.find((item) => item.id === 'learning-platform')
  const excel = projects.find((item) => item.id === 'excel')
  if (!flagship || !excel) return null

  return (
    <section className="screen screen-business sheet" id="business">
      <div className="container">
        <p className="section-kicker" data-reveal>
          03 — Бизнес и процессы
        </p>
        <h2 className="section-title" data-reveal>
          Автоматизация, обучение и рабочие инструменты
        </h2>
        <div className="business-layout">
          <article className="flagship-card" data-reveal>
            <div className="flagship-copy">
              <StatusBadge status={flagship.status} label={flagship.statusLabel} />
              <h3>{flagship.title}</h3>
              <p>
                Единая цифровая среда для обучения, адаптации, проверки знаний, аттестации, подтверждения квалификации,
                переобучения и освоения смежных профессий.
              </p>
              <div className="metric-row">
                {flagship.metrics?.slice(0, 2).map((item) => (
                  <Metric key={item.label} value={item.value} label={item.label} />
                ))}
              </div>
              <div className="flagship-actions">
                <span className="mini-time">В работе</span>
                <button className="btn btn-hero" type="button" onClick={() => open(flagship.id)}>
                  Смотреть кейс
                </button>
              </div>
            </div>
            <div className="platform-visual" aria-hidden="true">
              <strong>Обучающая платформа</strong>
              <ul>
                <li>Сотрудник</li>
                <li>Руководитель</li>
                <li>Администратор</li>
                <li>Экзаменатор</li>
              </ul>
              <span>Первые работающие страницы • в разработке и тестировании</span>
            </div>
          </article>
          <div className="business-projects-right">
            <article className="mini-card mini-card-excel" data-reveal>
              <h3>{excel.title}</h3>
              <p>HTML-помощник по формулам, горячим клавишам и практическим приёмам Excel.</p>
              <figure className="excel-preview-frame mini-shot">
                <div className="mini-shot-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <iframe
                  className="excel-preview"
                  src={excelProjectHref}
                  title="Не беси Excel — интерактивный тренажёр"
                  loading="lazy"
                />
              </figure>
              <div className="excel-footer">
                <p className="mini-time">3 часа</p>
                <a className="btn btn-hero" href={excelProjectHref} target="_blank" rel="noopener noreferrer">
                  Открыть проект
                </a>
              </div>
            </article>
            <article className="mini-card mini-card-assistant" data-reveal>
              <p className="mini-time">≈ 1 час</p>
              <h3>AI-ассистенты</h3>
              <p>Специализированные ассистенты для повторяющихся рабочих задач.</p>
              <ul>
                {assistantTags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
