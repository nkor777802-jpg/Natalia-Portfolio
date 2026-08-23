import { site } from '@/data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>Наталья</span>
        <span>{site.footerLine}</span>
      </div>
    </footer>
  )
}
