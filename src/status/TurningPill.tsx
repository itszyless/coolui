'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-turning-pill {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  padding: 6px 13px 6px 11px;
  border-radius: 20px;
  background: color-mix(in srgb, var(--color) 14%, transparent);
  color: var(--color);
}
.cool-turning-pill-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-turning-pill-dot {
  width: 11px;
  height: 11px;
  background: none;
  box-sizing: border-box;
  border: 2px solid color-mix(in srgb, var(--color) 28%, transparent);
  border-top-color: var(--color);
  animation: cool-turning-pill-go 0.8s linear infinite;
}
@keyframes cool-turning-pill-go {
  to {
    rotate: 360deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-turning-pill,
  .cool-turning-pill *,
  .cool-turning-pill::before,
  .cool-turning-pill::after,
  .cool-turning-pill *::before,
  .cool-turning-pill *::after {
    animation: none !important;
  }
}
`

export interface TurningPillProps {
  children: ReactNode
  color?: string
}

/** An arc that keeps turning in a tinted pill. The words carry the meaning, the signal is decoration. */
export function TurningPill({ children, color = '#4ade80' }: TurningPillProps) {
  return (
    <span className="cool-turning-pill" style={{ '--color': color } as CSSProperties}>
      <style href="cool-turning-pill" precedence="medium">
        {css}
      </style>
      <span className="cool-turning-pill-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
