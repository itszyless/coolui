'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-glazed-zoom-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-glazed-zoom-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-glazed-zoom-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-glazed-zoom-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-glazed-zoom-card-body {
  padding: 14px 16px 16px;
}
.cool-glazed-zoom-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-glazed-zoom-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-glazed-zoom-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-glazed-zoom-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
.cool-glazed-zoom-card::before {
  content: "";
  position: absolute;
  inset: -40%;
  z-index: 1;
  background: linear-gradient(115deg, transparent 42%, rgba(255, 255, 255, 0.2) 50%, transparent 58%);
  translate: -60% 0;
  pointer-events: none;
}
.cool-glazed-zoom-card:is(:hover, :focus-within, [data-active])::before {
  translate: 60% 0;
  transition: translate 1s cubic-bezier(0.3, 0.6, 0.3, 1);
}
.cool-glazed-zoom-card-media > * {
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  transition-duration: 0.8s;
}
.cool-glazed-zoom-card:is(:hover, :focus-within, [data-active]) .cool-glazed-zoom-card-media > * {
  scale: 1.12;
}
@media (prefers-reduced-motion: reduce) {
  .cool-glazed-zoom-card,
  .cool-glazed-zoom-card *,
  .cool-glazed-zoom-card::before,
  .cool-glazed-zoom-card::after,
  .cool-glazed-zoom-card *::before,
  .cool-glazed-zoom-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface GlazedZoomCardProps {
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

/** A sheet of glare slides over while the picture moves closer. Reacts to hover, to focus inside it, or to `active`. */
export function GlazedZoomCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: GlazedZoomCardProps) {
  return (
    <article
      className="cool-glazed-zoom-card"
      data-active={active || undefined}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-glazed-zoom-card" precedence="medium">
        {css}
      </style>
      <div className="cool-glazed-zoom-card-media">
        {children ?? <div className="cool-glazed-zoom-card-art" />}
      </div>
      <div className="cool-glazed-zoom-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
