'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-beating-readout {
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
.cool-beating-readout-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-beating-readout-dot {
  animation: cool-beating-readout-go 1.3s ease-in-out infinite;
}
@keyframes cool-beating-readout-go {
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
  .cool-beating-readout,
  .cool-beating-readout *,
  .cool-beating-readout::before,
  .cool-beating-readout::after,
  .cool-beating-readout *::before,
  .cool-beating-readout *::after {
    animation: none !important;
  }
}
`

export interface BeatingReadoutProps {
  children: ReactNode
  color?: string
}

/** A dot with a heartbeat as a machine readout. The words carry the meaning, the signal is decoration. */
export function BeatingReadout({ children, color = '#4ade80' }: BeatingReadoutProps) {
  return (
    <span className="cool-beating-readout" style={{ '--color': color } as CSSProperties}>
      <style href="cool-beating-readout" precedence="medium">
        {css}
      </style>
      <span className="cool-beating-readout-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
