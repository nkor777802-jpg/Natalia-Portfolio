import { useState, type MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '@/data/site'

export function goToSheet(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const node = document.getElementById(id)
  if (!node) return
  event.preventDefault()
  const header = document.querySelector('.header')
  const headerH = header instanceof HTMLElement ? header.offsetHeight : 58
  const top = Math.max(0, node.getBoundingClientRect().top + window.scrollY - headerH)
  const root = document.documentElement
  const previousSnap = root.style.scrollSnapType
  root.style.scrollSnapType = 'none'
  window.scrollTo({ top, behavior: 'smooth' })
  history.replaceState(null, '', `#${id}`)
  const restore = () => {
    root.style.scrollSnapType = previousSnap
    root.removeEventListener('scrollend', restore)
  }
  root.addEventListener('scrollend', restore, { once: true })
  window.setTimeout(restore, 900)
}

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="header-inner">
        <a
          className="brand"
          href="#hero"
          onClick={(event) => {
            close()
            goToSheet(event, 'hero')
          }}
        >
          НАТАЛЬЯ
        </a>
        <nav className={`nav ${open ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => {
                close()
                goToSheet(event, item.id)
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
