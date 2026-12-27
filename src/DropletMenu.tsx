'use client'

import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react'

export interface DropletMenuProps {
  trigger: ReactNode
  items: { label: string; icon: ReactNode; onSelect?: () => void }[]
  /** Distance from the trigger to each item, in px. */
  distance?: number
  /** How strongly drops cling to each other. */
  cling?: number
  duration?: number
  /** Degrees covered by the fan. */
  arc?: number
  size?: number
  color?: string
  /** Opens and closes on its own, for demos. */
  autoPlay?: boolean
}

const css = `
.droplet { position: relative; width: var(--drop); height: var(--drop); }
.droplet-goo { position: absolute; inset: 0; }
.droplet-blob, .droplet-btn {
  position: absolute; inset: 0; width: var(--drop); height: var(--drop); border: 0; border-radius: 50%;
  transition: transform var(--drop-time) cubic-bezier(.3, 1.35, .5, 1), opacity var(--drop-time);
}
.droplet-blob { background: var(--drop-color); }
.droplet-btn { display: grid; place-items: center; padding: 0; background: none; color: #fff; cursor: pointer; }
.droplet-btn:focus-visible { outline: 2px solid #7db4ff; outline-offset: 2px; }
.droplet-item { transform: scale(.6); }
.droplet-btn.droplet-item { opacity: 0; visibility: hidden; }
.droplet[data-open=true] .droplet-item { transform: translate(var(--x), var(--y)); }
.droplet[data-open=true] .droplet-btn.droplet-item { opacity: 1; visibility: visible; }
.droplet-trigger > span { display: grid; transition: rotate var(--drop-time); }
.droplet[data-open=true] .droplet-trigger > span { rotate: 45deg; }
@media (prefers-reduced-motion: reduce) { .droplet * { transition: none !important; } }
`

/** A menu whose buttons pull away from the trigger like drops of liquid. */
export function DropletMenu({
  trigger, items, distance = 62, cling = 7, duration = 0.55, arc = 120, size = 44, color = '#2b2b2b', autoPlay = false,
}: DropletMenuProps) {
  const id = useId()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!autoPlay || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setOpen((v) => !v), 1900)
    return () => clearInterval(timer)
  }, [autoPlay])

  const place = (i: number) => {
    const step = items.length > 1 ? i / (items.length - 1) - 0.5 : 0
    const angle = ((step * arc - 90) * Math.PI) / 180
    return { '--x': `${Math.cos(angle) * distance}px`, '--y': `${Math.sin(angle) * distance}px` } as CSSProperties
  }
  const style = { '--drop': `${size}px`, '--drop-time': `${duration}s`, '--drop-color': color } as CSSProperties
  return (
    <div className="droplet" data-open={open} style={style} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <style href="coolui-droplet-menu" precedence="default">{css}</style>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id={id} x="-300%" y="-300%" width="700%" height="700%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation={cling} result="blur" />
          <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>
      <div className="droplet-goo" aria-hidden="true" style={{ filter: `url(#${id})` }}>
        {items.map((item, i) => <span key={item.label} className="droplet-blob droplet-item" style={place(i)} />)}
        <span className="droplet-blob" />
      </div>
      {items.map((item, i) => (
        <button key={item.label} type="button" className="droplet-btn droplet-item" aria-label={item.label} style={place(i)}
          onClick={() => { item.onSelect?.(); setOpen(false) }}>{item.icon}</button>
      ))}
      <button type="button" className="droplet-btn droplet-trigger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{trigger}</span>
      </button>
    </div>
  )
}
