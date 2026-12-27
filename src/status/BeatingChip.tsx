'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-beating-chip {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  padding: 5px 12px 5px 10px;
  border-radius: 9px;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.17);
  color: #e4e4e7;
}
.cool-beating-chip-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-beating-chip-dot {
  animation: cool-beating-chip-go 1.3s ease-in-out infinite;
}
@keyframes cool-beating-chip-go {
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
  .cool-beating-chip,
  .cool-beating-chip *,
  .cool-beating-chip::before,
  .cool-beating-chip::after,
  .cool-beating-chip *::before,
  .cool-beating-chip *::after {
    animation: none !important;
  }
}
`

export interface BeatingChipProps {
  children: ReactNode
  color?: string
}

/** A dot with a heartbeat in an outlined chip. The words carry the meaning, the signal is decoration. */
export function BeatingChip({ children, color = '#4ade80' }: BeatingChipProps) {
  return (
    <span className="cool-beating-chip" style={{ '--color': color } as CSSProperties}>
      <style href="cool-beating-chip" precedence="medium">
        {css}
      </style>
      <span className="cool-beating-chip-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
