'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-bracketed-rule-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  background: #18181b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
  color: #f4f4f5;
}
.cool-bracketed-rule-card-media {
  height: 130px;
  overflow: hidden;
  border-radius: inherit;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.cool-bracketed-rule-card-media > * {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cool-bracketed-rule-card-art {
  background:
    radial-gradient(circle at 25% 20%, #818cf8, transparent 55%),
    radial-gradient(circle at 80% 35%, #f472b6, transparent 50%),
    radial-gradient(circle at 55% 100%, #2dd4bf, transparent 60%), #1e1b4b;
}
.cool-bracketed-rule-card-body {
  padding: 14px 16px 16px;
}
.cool-bracketed-rule-card-body h3 {
  display: inline;
  margin: 0;
  padding-bottom: 3px;
  font-size: 15px;
  font-weight: 500;
}
.cool-bracketed-rule-card-body p {
  margin: 6px 0 0;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.45;
}
.cool-bracketed-rule-card-body a {
  color: inherit;
  text-decoration: none;
}
.cool-bracketed-rule-card-body a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 4;
}
.cool-bracketed-rule-card {
  overflow: visible;
  border-radius: 6px;
}
.cool-bracketed-rule-card::after {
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
.cool-bracketed-rule-card:is(:hover, :focus-within, [data-active])::after {
  inset: -7px;
  opacity: 1;
}
.cool-bracketed-rule-card-body h3 {
  background: linear-gradient(var(--color) 0 0) 0 100% / 0 1.5px no-repeat;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-bracketed-rule-card:is(:hover, :focus-within, [data-active]) .cool-bracketed-rule-card-body h3 {
  background-size: 100% 1.5px;
}
@media (prefers-reduced-motion: reduce) {
  .cool-bracketed-rule-card,
  .cool-bracketed-rule-card *,
  .cool-bracketed-rule-card::before,
  .cool-bracketed-rule-card::after,
  .cool-bracketed-rule-card *::before,
  .cool-bracketed-rule-card *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BracketedRuleCardProps {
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

/** Corner marks close around it while a rule draws under the title. Reacts to hover, to focus inside it, or to `active`. */
export function BracketedRuleCard({
  title,
  text,
  children,
  href,
  active,
  color = '#a5b4fc',
  width = 250,
}: BracketedRuleCardProps) {
  return (
    <article
      className="cool-bracketed-rule-card"
      data-active={active || undefined}
      style={{ width, maxWidth: '100%', '--color': color } as CSSProperties}
    >
      <style href="cool-bracketed-rule-card" precedence="medium">
        {css}
      </style>
      <div className="cool-bracketed-rule-card-media">
        {children ?? <div className="cool-bracketed-rule-card-art" />}
      </div>
      <div className="cool-bracketed-rule-card-body">
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
        <p>
          <span>{text}</span>
        </p>
      </div>
    </article>
  )
}
