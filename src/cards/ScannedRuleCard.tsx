'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-scanned-rule-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-scanned-rule-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-scanned-rule-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-scanned-rule-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-scanned-rule-card-body {
  padding: 14px 16px 16px;
}
.cool-scanned-rule-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-scanned-rule-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-scanned-rule-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-scanned-rule-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
.cool-scanned-rule-card::before {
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
.cool-scanned-rule-card:is(:hover, :focus-within, [data-active])::before {
  opacity: 1;
  animation: cool-scanned-rule-card-scan 1.9s ease-in-out infinite;
}
@keyframes cool-scanned-rule-card-scan {
  to {
    translate: 0 300px;
  }
}
.cool-scanned-rule-card-body h3 {
  background: linear-gradient(var(--color) 0 0) 0 100% / 0 1.5px no-repeat;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-scanned-rule-card:is(:hover, :focus-within, [data-active]) .cool-scanned-rule-card-body h3 {
  background-size: 100% 1.5px;
}
@media (prefers-reduced-motion: reduce) {
  .cool-scanned-rule-card,
  .cool-scanned-rule-card *,
  .cool-scanned-rule-card::before,
  .cool-scanned-rule-card::after,
  .cool-scanned-rule-card *::before,
  .cool-scanned-rule-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface ScannedRuleCardProps {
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

/** A scan line reads it top to bottom while a rule draws under the title. Reacts to hover, to focus inside it, or to `active`. */
export function ScannedRuleCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: ScannedRuleCardProps) {
  return (
    <article
      className="cool-scanned-rule-card"
      data-active={active || undefined}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-scanned-rule-card" precedence="medium">
        {css}
      </style>
      <div className="cool-scanned-rule-card-media">
        {children ?? <div className="cool-scanned-rule-card-art" />}
      </div>
      <div className="cool-scanned-rule-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
