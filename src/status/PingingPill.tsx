'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-pinging-pill {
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
.cool-pinging-pill-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-pinging-pill-dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--color);
  animation: cool-pinging-pill-go 1.6s ease-out infinite;
}
@keyframes cool-pinging-pill-go {
  from {
    opacity: 0.7;
  }
  to {
    scale: 3.2;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pinging-pill,
  .cool-pinging-pill *,
  .cool-pinging-pill::before,
  .cool-pinging-pill::after,
  .cool-pinging-pill *::before,
  .cool-pinging-pill *::after {
    animation: none !important;
  }
}
`

export interface PingingPillProps {
  children: ReactNode
  color?: string
}

/** A dot that sends out rings in a tinted pill. The words carry the meaning, the signal is decoration. */
export function PingingPill({ children, color = '#4ade80' }: PingingPillProps) {
  return (
    <span className="cool-pinging-pill" style={{ '--color': color } as CSSProperties}>
      <style href="cool-pinging-pill" precedence="medium">
        {css}
      </style>
      <span className="cool-pinging-pill-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
