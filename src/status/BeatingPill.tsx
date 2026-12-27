'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-beating-pill {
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
.cool-beating-pill-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-beating-pill-dot {
  animation: cool-beating-pill-go 1.3s ease-in-out infinite;
}
@keyframes cool-beating-pill-go {
  0%,
  40%,
  100% {
    scale: 1;
  }
  12% {
    scale: 1.6;
  }
  22% {
    scale: 1.05;
  }
  30% {
    scale: 1.4;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-beating-pill,
  .cool-beating-pill *,
  .cool-beating-pill::before,
  .cool-beating-pill::after,
  .cool-beating-pill *::before,
  .cool-beating-pill *::after {
    animation: none !important;
  }
}
`

export interface BeatingPillProps {
  children: ReactNode
  color?: string
}

/** A dot with a heartbeat in a tinted pill. The words carry the meaning, the signal is decoration. */
export function BeatingPill({ children, color = '#4ade80' }: BeatingPillProps) {
  return (
    <span className="cool-beating-pill" style={{ '--color': color } as CSSProperties}>
      <style href="cool-beating-pill" precedence="medium">
        {css}
      </style>
      <span className="cool-beating-pill-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
