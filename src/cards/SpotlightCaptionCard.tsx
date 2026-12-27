'use client'

import { type CSSProperties, type PointerEvent, type ReactNode } from 'react'

const css = `
.cool-spotlight-caption-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-spotlight-caption-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-spotlight-caption-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-spotlight-caption-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-spotlight-caption-card-body {
  padding: 14px 16px 16px;
}
.cool-spotlight-caption-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-spotlight-caption-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-spotlight-caption-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-spotlight-caption-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
.cool-spotlight-caption-card::before {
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
.cool-spotlight-caption-card:is(:hover, :focus-within, [data-active])::before {
  opacity: 1;
}
.cool-spotlight-caption-card-body p {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-spotlight-caption-card-body p > span {
  overflow: hidden;
}
.cool-spotlight-caption-card:is(:hover, :focus-within, [data-active]) .cool-spotlight-caption-card-body p {
  grid-template-rows: 1fr;
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-spotlight-caption-card,
  .cool-spotlight-caption-card *,
  .cool-spotlight-caption-card::before,
  .cool-spotlight-caption-card::after,
  .cool-spotlight-caption-card *::before,
  .cool-spotlight-caption-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SpotlightCaptionCardProps {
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

/** Light follows the pointer across it while the text slides up. Reacts to hover, to focus inside it, or to `active`. */
export function SpotlightCaptionCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: SpotlightCaptionCardProps) {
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
      className="cool-spotlight-caption-card"
      data-active={active || undefined}
      onPointerMove={move}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-spotlight-caption-card" precedence="medium">
        {css}
      </style>
      <div className="cool-spotlight-caption-card-media">
        {children ?? <div className="cool-spotlight-caption-card-art" />}
      </div>
      <div className="cool-spotlight-caption-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
