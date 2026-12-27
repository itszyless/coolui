'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-beaming-arrow-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-beaming-arrow-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-beaming-arrow-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-beaming-arrow-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-beaming-arrow-card-body {
  padding: 14px 16px 16px;
}
.cool-beaming-arrow-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-beaming-arrow-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-beaming-arrow-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-beaming-arrow-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
@property --cool-beaming-arrow-card-turn {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-beaming-arrow-card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-beaming-arrow-card-turn),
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
  animation: cool-beaming-arrow-card-orbit 2.6s linear infinite paused;
  pointer-events: none;
}
.cool-beaming-arrow-card:is(:hover, :focus-within, [data-active])::after {
  opacity: 1;
  animation-play-state: running;
}
@keyframes cool-beaming-arrow-card-orbit {
  to {
    --cool-beaming-arrow-card-turn: 360deg;
  }
}
.cool-beaming-arrow-card-go {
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
.cool-beaming-arrow-card:is(:hover, :focus-within, [data-active]) .cool-beaming-arrow-card-go {
  translate: 0 0;
  opacity: 1;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-beaming-arrow-card,
  .cool-beaming-arrow-card *,
  .cool-beaming-arrow-card::before,
  .cool-beaming-arrow-card::after,
  .cool-beaming-arrow-card *::before,
  .cool-beaming-arrow-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BeamingArrowCardProps {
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

/** A beam circles the edge while an arrow slips into the corner. Reacts to hover, to focus inside it, or to `active`. */
export function BeamingArrowCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: BeamingArrowCardProps) {
  return (
    <article
      className="cool-beaming-arrow-card"
      data-active={active || undefined}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-beaming-arrow-card" precedence="medium">
        {css}
      </style>
      <div className="cool-beaming-arrow-card-media">
        {children ?? <div className="cool-beaming-arrow-card-art" />}
      </div>
      <div className="cool-beaming-arrow-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
      <span className="cool-beaming-arrow-card-go" aria-hidden="true">
        ↗
      </span>
    </article>
  )
}
