'use client'

import { type CSSProperties, type PointerEvent, type ReactNode } from 'react'

const css = `
.cool-spotlight-develop-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-spotlight-develop-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-spotlight-develop-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-spotlight-develop-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-spotlight-develop-card-body {
  padding: 14px 16px 16px;
}
.cool-spotlight-develop-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-spotlight-develop-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-spotlight-develop-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-spotlight-develop-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
.cool-spotlight-develop-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
  background: radial-gradient(
    220px circle at var(--x, 50%) var(--y, 30%),
    color-mix(in srgb, var(--color) 32%, transparent),
    transparent
  );
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}
.cool-spotlight-develop-card:is(:hover, :focus-within, [data-active])::before {
  opacity: 1;
}
.cool-spotlight-develop-card-media > * {
  filter: grayscale(1) contrast(0.85) brightness(0.75);
  transition: filter 0.6s;
}
.cool-spotlight-develop-card:is(:hover, :focus-within, [data-active]) .cool-spotlight-develop-card-media > * {
  filter: none;
}
@media (prefers-reduced-motion: reduce) {
  .cool-spotlight-develop-card,
  .cool-spotlight-develop-card *,
  .cool-spotlight-develop-card::before,
  .cool-spotlight-develop-card::after,
  .cool-spotlight-develop-card *::before,
  .cool-spotlight-develop-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SpotlightDevelopCardProps {
  title: string
  text: string
  /** The picture. A soft gradient stands in when it is missing. */
  children?: ReactNode
  href?: string
  /** Holds the hovered look. */
  active?: boolean
  color?: string
  width?: number
}

/** Light follows the pointer across it while the picture gains its colour. Reacts to hover, to focus inside it, or to `active`. */
export function SpotlightDevelopCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: SpotlightDevelopCardProps) {
  const move = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    const set = (name: string, value: string) => e.currentTarget.style.setProperty(name, value)
    set('--x', `${x}px`)
    set('--y', `${y}px`)
  }

  return (
    <article
      className="cool-spotlight-develop-card"
      data-active={active || undefined}
      onPointerMove={move}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-spotlight-develop-card" precedence="medium">
        {css}
      </style>
      <div className="cool-spotlight-develop-card-media">
        {children ?? <div className="cool-spotlight-develop-card-art" />}
      </div>
      <div className="cool-spotlight-develop-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
