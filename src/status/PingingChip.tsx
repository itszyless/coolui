'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-pinging-chip {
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
.cool-pinging-chip-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-pinging-chip-dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--color);
  animation: cool-pinging-chip-go 1.6s ease-out infinite;
}
@keyframes cool-pinging-chip-go {
  from {
    opacity: 0.7;
  }
  to {
    scale: 3.2;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pinging-chip,
  .cool-pinging-chip *,
  .cool-pinging-chip::before,
  .cool-pinging-chip::after,
  .cool-pinging-chip *::before,
  .cool-pinging-chip *::after {
    animation: none !important;
  }
}
`

export interface PingingChipProps {
  children: ReactNode
  color?: string
}

/** A dot that sends out rings in an outlined chip. The words carry the meaning, the signal is decoration. */
export function PingingChip({ children, color = '#4ade80' }: PingingChipProps) {
  return (
    <span className="cool-pinging-chip" style={{ '--color': color } as CSSProperties}>
      <style href="cool-pinging-chip" precedence="medium">
        {css}
      </style>
      <span className="cool-pinging-chip-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
