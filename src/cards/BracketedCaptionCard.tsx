'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-bracketed-caption-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-bracketed-caption-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-bracketed-caption-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-bracketed-caption-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-bracketed-caption-card-body {
  padding: 14px 16px 16px;
}
.cool-bracketed-caption-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-bracketed-caption-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-bracketed-caption-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-bracketed-caption-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
.cool-bracketed-caption-card {
  overflow: visible;
  border-radius: 6px;
}
.cool-bracketed-caption-card::after {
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
.cool-bracketed-caption-card:is(:hover, :focus-within, [data-active])::after {
  inset: -7px;
  opacity: 1;
}
.cool-bracketed-caption-card-body p {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-bracketed-caption-card-body p > span {
  overflow: hidden;
}
.cool-bracketed-caption-card:is(:hover, :focus-within, [data-active]) .cool-bracketed-caption-card-body p {
  grid-template-rows: 1fr;
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-bracketed-caption-card,
  .cool-bracketed-caption-card *,
  .cool-bracketed-caption-card::before,
  .cool-bracketed-caption-card::after,
  .cool-bracketed-caption-card *::before,
  .cool-bracketed-caption-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BracketedCaptionCardProps {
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

/** Corner marks close around it while the text slides up. Reacts to hover, to focus inside it, or to `active`. */
export function BracketedCaptionCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: BracketedCaptionCardProps) {
  return (
    <article
      className="cool-bracketed-caption-card"
      data-active={active || undefined}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-bracketed-caption-card" precedence="medium">
        {css}
      </style>
      <div className="cool-bracketed-caption-card-media">
        {children ?? <div className="cool-bracketed-caption-card-art" />}
      </div>
      <div className="cool-bracketed-caption-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
