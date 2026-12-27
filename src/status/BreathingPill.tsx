'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-breathing-pill {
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
.cool-breathing-pill-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-breathing-pill-dot {
  animation: cool-breathing-pill-go 2.4s ease-in-out infinite;
}
@keyframes cool-breathing-pill-go {
  50% {
    opacity: 0.3;
    scale: 0.75;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-breathing-pill,
  .cool-breathing-pill *,
  .cool-breathing-pill::before,
  .cool-breathing-pill::after,
  .cool-breathing-pill *::before,
  .cool-breathing-pill *::after {
    animation: none !important;
  }
}
`

export interface BreathingPillProps {
  children: ReactNode
  color?: string
}

/** A dot that breathes in a tinted pill. The words carry the meaning, the signal is decoration. */
export function BreathingPill({ children, color = '#4ade80' }: BreathingPillProps) {
  return (
    <span className="cool-breathing-pill" style={{ '--color': color } as CSSProperties}>
      <style href="cool-breathing-pill" precedence="medium">
        {css}
      </style>
      <span className="cool-breathing-pill-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
