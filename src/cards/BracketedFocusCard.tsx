'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-bracketed-focus-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-bracketed-focus-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-bracketed-focus-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-bracketed-focus-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-bracketed-focus-card-body {
  padding: 14px 16px 16px;
}
.cool-bracketed-focus-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-bracketed-focus-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-bracketed-focus-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-bracketed-focus-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
.cool-bracketed-focus-card {
  overflow: visible;
  border-radius: 6px;
}
.cool-bracketed-focus-card::after {
  content: "";
  position: absolute;
  inset: 10px;
  --l: linear-gradient(var(--color) 0 0);
  background:
    var(--l) 0 0 / 14px 1.5px,
    var(--l) 0 0 / 1.5px 14px,
    var(--l) 100% 0 / 14px 1.5px,
    var(--l) 100% 0 / 1.5px 14px,
    var(--l) 0 100% / 14px 1.5px,
    var(--l) 0 100% / 1.5px 14px,
    var(--l) 100% 100% / 14px 1.5px,
    var(--l) 100% 100% / 1.5px 14px;
  background-repeat: no-repeat;
  opacity: 0;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  pointer-events: none;
}
.cool-bracketed-focus-card:is(:hover, :focus-within, [data-active])::after {
  inset: -7px;
  opacity: 1;
}
.cool-bracketed-focus-card-body p {
  opacity: 0.35;
  filter: blur(3px);
  transition:
    opacity 0.4s,
    filter 0.4s;
}
.cool-bracketed-focus-card:is(:hover, :focus-within, [data-active]) .cool-bracketed-focus-card-body p {
  opacity: 1;
  filter: none;
}
@media (prefers-reduced-motion: reduce) {
  .cool-bracketed-focus-card,
  .cool-bracketed-focus-card *,
  .cool-bracketed-focus-card::before,
  .cool-bracketed-focus-card::after,
  .cool-bracketed-focus-card *::before,
  .cool-bracketed-focus-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BracketedFocusCardProps {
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

/** Corner marks close around it while the text comes into focus. Reacts to hover, to focus inside it, or to `active`. */
export function BracketedFocusCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: BracketedFocusCardProps) {
  return (
    <article
      className="cool-bracketed-focus-card"
      data-active={active || undefined}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-bracketed-focus-card" precedence="medium">
        {css}
      </style>
      <div className="cool-bracketed-focus-card-media">
        {children ?? <div className="cool-bracketed-focus-card-art" />}
      </div>
      <div className="cool-bracketed-focus-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
