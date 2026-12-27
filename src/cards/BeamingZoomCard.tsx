'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-beaming-zoom-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-beaming-zoom-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-beaming-zoom-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-beaming-zoom-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-beaming-zoom-card-body {
  padding: 14px 16px 16px;
}
.cool-beaming-zoom-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-beaming-zoom-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-beaming-zoom-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-beaming-zoom-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
@property --cool-beaming-zoom-card-turn {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-beaming-zoom-card::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 2;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-beaming-zoom-card-turn),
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
  animation: cool-beaming-zoom-card-orbit 2.6s linear infinite paused;
  pointer-events: none;
}
.cool-beaming-zoom-card:is(:hover, :focus-within, [data-active])::after {
  opacity: 1;
  animation-play-state: running;
}
@keyframes cool-beaming-zoom-card-orbit {
  to {
    --cool-beaming-zoom-card-turn: 360deg;
  }
}
.cool-beaming-zoom-card-media > * {
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  transition-duration: 0.8s;
}
.cool-beaming-zoom-card:is(:hover, :focus-within, [data-active]) .cool-beaming-zoom-card-media > * {
  scale: 1.12;
}
@media (prefers-reduced-motion: reduce) {
  .cool-beaming-zoom-card,
  .cool-beaming-zoom-card *,
  .cool-beaming-zoom-card::before,
  .cool-beaming-zoom-card::after,
  .cool-beaming-zoom-card *::before,
  .cool-beaming-zoom-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BeamingZoomCardProps {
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

/** A beam circles the edge while the picture moves closer. Reacts to hover, to focus inside it, or to `active`. */
export function BeamingZoomCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: BeamingZoomCardProps) {
  return (
    <article
      className="cool-beaming-zoom-card"
      data-active={active || undefined}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-beaming-zoom-card" precedence="medium">
        {css}
      </style>
      <div className="cool-beaming-zoom-card-media">
        {children ?? <div className="cool-beaming-zoom-card-art" />}
      </div>
      <div className="cool-beaming-zoom-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
