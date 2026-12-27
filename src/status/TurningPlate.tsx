'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-turning-plate {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  padding: 8px 14px 8px 12px;
  border-radius: 12px;
  background: #232328;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 6px 16px -8px #000;
  color: #f4f4f5;
}
.cool-turning-plate-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-turning-plate-dot {
  width: 11px;
  height: 11px;
  background: none;
  box-sizing: border-box;
  border: 2px solid color-mix(in srgb, var(--color) 28%, transparent);
  border-top-color: var(--color);
  animation: cool-turning-plate-go 0.8s linear infinite;
}
@keyframes cool-turning-plate-go {
  to {
    rotate: 360deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-turning-plate,
  .cool-turning-plate *,
  .cool-turning-plate::before,
  .cool-turning-plate::after,
  .cool-turning-plate *::before,
  .cool-turning-plate *::after {
    animation: none !important;
  }
}
`

export interface TurningPlateProps {
  children: ReactNode
  color?: string
}

/** An arc that keeps turning on a solid dark plate. The words carry the meaning, the signal is decoration. */
export function TurningPlate({ children, color = '#4ade80' }: TurningPlateProps) {
  return (
    <span className="cool-turning-plate" style={{ '--color': color } as CSSProperties}>
      <style href="cool-turning-plate" precedence="medium">
        {css}
      </style>
      <span className="cool-turning-plate-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
