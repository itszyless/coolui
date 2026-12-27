'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-beaming-focus-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-beaming-focus-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-beaming-focus-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-beaming-focus-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-beaming-focus-card-body {
  padding: 14px 16px 16px;
}
.cool-beaming-focus-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-beaming-focus-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-beaming-focus-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-beaming-focus-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
@property --cool-beaming-focus-card-turn {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-beaming-focus-card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-beaming-focus-card-turn),
    transparent 60%,
    var(--color) 85%,
    #fff 92%,
    transparent
  );
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  opacity: 0;
  transition: opacity 0.4s;
  animation: cool-beaming-focus-card-orbit 2.6s linear infinite paused;
  pointer-events: none;
}
.cool-beaming-focus-card:is(:hover, :focus-within, [data-active])::after {
  opacity: 1;
  animation-play-state: running;
}
@keyframes cool-beaming-focus-card-orbit {
  to {
    --cool-beaming-focus-card-turn: 360deg;
  }
}
.cool-beaming-focus-card-body p {
  opacity: 0.35;
  filter: blur(3px);
  transition:
    opacity 0.4s,
    filter 0.4s;
}
.cool-beaming-focus-card:is(:hover, :focus-within, [data-active]) .cool-beaming-focus-card-body p {
  opacity: 1;
  filter: none;
}
@media (prefers-reduced-motion: reduce) {
  .cool-beaming-focus-card,
  .cool-beaming-focus-card *,
  .cool-beaming-focus-card::before,
  .cool-beaming-focus-card::after,
  .cool-beaming-focus-card *::before,
  .cool-beaming-focus-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BeamingFocusCardProps {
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

/** A beam circles the edge while the text comes into focus. Reacts to hover, to focus inside it, or to `active`. */
export function BeamingFocusCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: BeamingFocusCardProps) {
  return (
    <article
      className="cool-beaming-focus-card"
      data-active={active || undefined}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-beaming-focus-card" precedence="medium">
        {css}
      </style>
      <div className="cool-beaming-focus-card-media">
        {children ?? <div className="cool-beaming-focus-card-art" />}
      </div>
      <div className="cool-beaming-focus-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
