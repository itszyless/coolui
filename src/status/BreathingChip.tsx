'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-breathing-chip {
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
.cool-breathing-chip-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-breathing-chip-dot {
  animation: cool-breathing-chip-go 2.4s ease-in-out infinite;
}
@keyframes cool-breathing-chip-go {
  50% {
    opacity: 0.3;
    scale: 0.75;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-breathing-chip,
  .cool-breathing-chip *,
  .cool-breathing-chip::before,
  .cool-breathing-chip::after,
  .cool-breathing-chip *::before,
  .cool-breathing-chip *::after {
    animation: none !important;
  }
}
`

export interface BreathingChipProps {
  children: ReactNode
  color?: string
}

/** A dot that breathes in an outlined chip. The words carry the meaning, the signal is decoration. */
export function BreathingChip({ children, color = '#4ade80' }: BreathingChipProps) {
  return (
    <span className="cool-breathing-chip" style={{ '--color': color } as CSSProperties}>
      <style href="cool-breathing-chip" precedence="medium">
        {css}
      </style>
      <span className="cool-breathing-chip-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
