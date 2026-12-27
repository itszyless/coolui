'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-turning-chip {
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
.cool-turning-chip-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-turning-chip-dot {
  width: 11px;
  height: 11px;
  background: none;
  box-sizing: border-box;
  border: 2px solid color-mix(in srgb, var(--color) 28%, transparent);
  border-top-color: var(--color);
  animation: cool-turning-chip-go 0.8s linear infinite;
}
@keyframes cool-turning-chip-go {
  to {
    rotate: 360deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-turning-chip,
  .cool-turning-chip *,
  .cool-turning-chip::before,
  .cool-turning-chip::after,
  .cool-turning-chip *::before,
  .cool-turning-chip *::after {
    animation: none !important;
  }
}
`

export interface TurningChipProps {
  children: ReactNode
  color?: string
}

/** An arc that keeps turning in an outlined chip. The words carry the meaning, the signal is decoration. */
export function TurningChip({ children, color = '#4ade80' }: TurningChipProps) {
  return (
    <span className="cool-turning-chip" style={{ '--color': color } as CSSProperties}>
      <style href="cool-turning-chip" precedence="medium">
        {css}
      </style>
      <span className="cool-turning-chip-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
