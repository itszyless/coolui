'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-scanned-arrow-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-scanned-arrow-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-scanned-arrow-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-scanned-arrow-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-scanned-arrow-card-body {
  padding: 14px 16px 16px;
}
.cool-scanned-arrow-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-scanned-arrow-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-scanned-arrow-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-scanned-arrow-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
.cool-scanned-arrow-card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 60px;
  z-index: 1;
  background: linear-gradient(transparent, color-mix(in srgb, var(--color) 30%, transparent));
  border-bottom: 1px solid var(--color);
  translate: 0 -62px;
  opacity: 0;
  pointer-events: none;
}
.cool-scanned-arrow-card:is(:hover, :focus-within, [data-active])::before {
  opacity: 1;
  animation: cool-scanned-arrow-card-scan 1.9s ease-in-out infinite;
}
@keyframes cool-scanned-arrow-card-scan {
  to {
    translate: 0 300px;
  }
}
.cool-scanned-arrow-card-go {
  position: absolute;
  right: 14px;
  top: 14px;
  z-index: 3;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #fff;
  color: #111;
  font-size: 14px;
  translate: 10px -10px;
  opacity: 0;
  scale: 0.5;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-scanned-arrow-card:is(:hover, :focus-within, [data-active]) .cool-scanned-arrow-card-go {
  translate: 0 0;
  opacity: 1;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-scanned-arrow-card,
  .cool-scanned-arrow-card *,
  .cool-scanned-arrow-card::before,
  .cool-scanned-arrow-card::after,
  .cool-scanned-arrow-card *::before,
  .cool-scanned-arrow-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface ScannedArrowCardProps {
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

/** A scan line reads it top to bottom while an arrow slips into the corner. Reacts to hover, to focus inside it, or to `active`. */
export function ScannedArrowCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: ScannedArrowCardProps) {
  return (
    <article
      className="cool-scanned-arrow-card"
      data-active={active || undefined}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-scanned-arrow-card" precedence="medium">
        {css}
      </style>
      <div className="cool-scanned-arrow-card-media">
        {children ?? <div className="cool-scanned-arrow-card-art" />}
      </div>
      <div className="cool-scanned-arrow-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
      <span className="cool-scanned-arrow-card-go" aria-hidden="true">
        ↗
      </span>
    </article>
  )
}
