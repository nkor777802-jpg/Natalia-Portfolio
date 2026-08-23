import { projects } from '@/data/projects'

const casePoints = [
  {
    num: '01',
    kicker: 'Запрос',
    title: 'Новая компания выходит на рынок',
    text: 'Нужно быстро сформировать цифровое присутствие и понятное позиционирование.',
  },
  {
    num: '02',
    kicker: 'Собрано',
    title: 'Структура и первые страницы',
    text: 'Сформирована логика сайта, визуальная система и рабочий каркас.',
  },
  {
    num: '03',
    kicker: 'В работе',
    title: 'Контент и конкурентные отличия',
    text: 'Дорабатываются функции, наполнение и способы привлечения внимания целевой аудитории.',
  },
]

const processSteps = ['Запрос', 'Анализ', 'Структура', 'Прототип', 'Первые страницы']

export function Clients() {
  const project = projects.find((item) => item.id === 'robotics-site')
  if (!project) return null

  return (
    <section className="screen screen-clients sheet" id="clients">
      <div className="container">
        <p className="section-kicker" data-reveal>
          05 — Для заказчиков
        </p>
        <h2 className="section-title" data-reveal>
          От запроса клиента — к цифровому решению
        </h2>
        <div className="clients-layout">
          <figure className="client-preview" data-reveal="left">
            <div className="client-browser">
              <div className="client-browser-bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <img src={project.images.primary} alt="Текущая версия сайта компании по промышленной роботизации" />
            </div>
            <figcaption>Текущая версия • в разработке</figcaption>
          </figure>
          <div className="client-copy" data-reveal="right">
            <h3>{project.title}</h3>
            <div className="client-timing">
              <strong>&lt; 1 недели</strong>
              <span>от задачи до первых рабочих страниц</span>
            </div>
            <ol className="client-points">
              {casePoints.map((item) => (
                <li key={item.num}>
                  <span>
                    {item.num} — {item.kicker}
                  </span>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
            <ol className="client-track" aria-label="Путь проекта">
              {processSteps.map((step) => (
                <li key={step}>
                  <i aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
