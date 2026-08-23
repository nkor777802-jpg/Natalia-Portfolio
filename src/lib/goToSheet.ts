import type { MouseEvent } from 'react'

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
