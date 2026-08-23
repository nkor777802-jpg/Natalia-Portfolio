import { useState } from 'react'

const screens = [
  { src: '/projects/lk-platform/lk-platform-main.png', label: 'Главная' },
  { src: '/projects/lk-platform/lk-platform-learning-system.png', label: 'Система обучения' },
  { src: '/projects/lk-platform/lk-platform-professions.png', label: 'Программы по профессиям' },
  { src: '/projects/lk-platform/lk-platform-management.png', label: 'Руководство' },
] as const

export function PlatformScreens() {
  const [active, setActive] = useState(0)
  const current = screens[active]

  return (
    <section className="case-block platform-screens">
      <h3>Реальные экраны платформы</h3>
      <p className="platform-screens-lead">Работающий интерфейс корпоративной системы обучения</p>
      <div className="platform-gallery">
        <figure className="platform-stage">
          <div className="platform-stage-frame">
            <img key={current.src} src={current.src} alt={current.label} />
          </div>
          <figcaption>{current.label}</figcaption>
        </figure>
        <div className="platform-thumbs" role="list">
          {screens.map((item, index) =>
            index === active ? null : (
              <button
                key={item.src}
                type="button"
                role="listitem"
                onClick={() => setActive(index)}
              >
                <img src={item.src} alt="" />
                <span>{item.label}</span>
              </button>
            ),
          )}
        </div>
      </div>
    </section>
  )
}
