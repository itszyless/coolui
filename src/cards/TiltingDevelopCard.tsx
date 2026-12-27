'use client'

import { type CSSProperties, type PointerEvent, type ReactNode } from 'react'

const css = `
.cool-tilting-develop-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-tilting-develop-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-tilting-develop-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-tilting-develop-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-tilting-develop-card-body {
  padding: 14px 16px 16px;
}
.cool-tilting-develop-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-tilting-develop-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-tilting-develop-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-tilting-develop-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
.cool-tilting-develop-card {
  transition: transform 0.35s ease-out;
}
.cool-tilting-develop-card:is(:hover, :focus-within, [data-active]) {
  transform: perspective(700px) rotateX(calc((50 - var(--py, 20)) * 0.22deg))
    rotateY(calc((var(--px, 75) - 50) * 0.22deg));
}
.cool-tilting-develop-card-media > * {
  filter: grayscale(1) contrast(0.85) brightness(0.75);
  transition: filter 0.6s;
}
.cool-tilting-develop-card:is(:hover, :focus-within, [data-active]) .cool-tilting-develop-card-media > * {
  filter: none;
}
@media (prefers-reduced-motion: reduce) {
  .cool-tilting-develop-card,
  .cool-tilting-develop-card *,
  .cool-tilting-develop-card::before,
  .cool-tilting-develop-card::after,
  .cool-tilting-develop-card *::before,
  .cool-tilting-develop-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface TiltingDevelopCardProps {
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

/** It leans toward the pointer while the picture gains its colour. Reacts to hover, to focus inside it, or to `active`. */
export function TiltingDevelopCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: TiltingDevelopCardProps) {
  const move = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    const set = (name: string, value: string) => e.currentTarget.style.setProperty(name, value)
    set('--px', String((x / box.width) * 100))
    set('--py', String((y / box.height) * 100))
  }

  return (
    <article
      className="cool-tilting-develop-card"
      data-active={active || undefined}
      onPointerMove={move}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-tilting-develop-card" precedence="medium">
        {css}
      </style>
      <div className="cool-tilting-develop-card-media">
        {children ?? <div className="cool-tilting-develop-card-art" />}
      </div>
      <div className="cool-tilting-develop-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
