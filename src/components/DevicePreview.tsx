import { type ReactNode } from 'react'

function Frame({
  href,
  label,
  className,
  children,
}: {
  href?: string
  label: string
  className: string
  children: ReactNode
}) {
  if (!href) {
    return <div className={className}>{children}</div>
  }

  return (
    <a
      className={`device-link ${className}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  )
}

export function DevicePreview({
  kind,
  src,
  secondary,
  alt,
  href,
  caption,
}: {
  kind: 'duo' | 'phone' | 'laptop'
  src?: string
  secondary?: string
  alt: string
  href?: string
  caption?: string
}) {
  return (
    <div className={`device-preview is-${kind}`}>
      {kind !== 'phone' ? (
        <Frame href={href} label={alt} className="laptop">
          <div className="laptop-bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="laptop-screen">
            {src ? <img src={src} alt={alt} /> : <div className="media-slot" />}
          </div>
        </Frame>
      ) : null}

      {kind === 'phone' || (kind === 'duo' && secondary) ? (
        <Frame href={href} label={alt} className="phone">
          <div className="phone-screen">
            <img src={kind === 'phone' ? src : secondary} alt={alt} />
          </div>
        </Frame>
      ) : null}

      {caption ? <p className="device-caption">{caption}</p> : null}
    </div>
  )
}
