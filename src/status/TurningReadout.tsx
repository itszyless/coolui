'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-turning-readout {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  padding: 4px 9px;
  border-left: 2px solid var(--color);
  background: rgba(255, 255, 255, 0.04);
  color: #e4e4e7;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.cool-turning-readout-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-turning-readout-dot {
  width: 11px;
  height: 11px;
  background: none;
  box-sizing: border-box;
  border: 2px solid color-mix(in srgb, var(--color) 28%, transparent);
  border-top-color: var(--color);
  animation: cool-turning-readout-go 0.8s linear infinite;
}
@keyframes cool-turning-readout-go {
  to {
    rotate: 360deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-turning-readout,
  .cool-turning-readout *,
  .cool-turning-readout::before,
  .cool-turning-readout::after,
  .cool-turning-readout *::before,
  .cool-turning-readout *::after {
    animation: none !important;
  }
}
`

export interface TurningReadoutProps {
  children: ReactNode
  color?: string
}

/** An arc that keeps turning as a machine readout. The words carry the meaning, the signal is decoration. */
export function TurningReadout({ children, color = '#4ade80' }: TurningReadoutProps) {
  return (
    <span className="cool-turning-readout" style={{ '--color': color } as CSSProperties}>
      <style href="cool-turning-readout" precedence="medium">
        {css}
      </style>
      <span className="cool-turning-readout-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
