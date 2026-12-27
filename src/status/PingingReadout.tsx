'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-pinging-readout {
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
.cool-pinging-readout-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-pinging-readout-dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--color);
  animation: cool-pinging-readout-go 1.6s ease-out infinite;
}
@keyframes cool-pinging-readout-go {
  from {
    opacity: 0.7;
  }
  to {
    scale: 3.2;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pinging-readout,
  .cool-pinging-readout *,
  .cool-pinging-readout::before,
  .cool-pinging-readout::after,
  .cool-pinging-readout *::before,
  .cool-pinging-readout *::after {
    animation: none !important;
  }
}
`

export interface PingingReadoutProps {
  children: ReactNode
  color?: string
}

/** A dot that sends out rings as a machine readout. The words carry the meaning, the signal is decoration. */
export function PingingReadout({ children, color = '#4ade80' }: PingingReadoutProps) {
  return (
    <span className="cool-pinging-readout" style={{ '--color': color } as CSSProperties}>
      <style href="cool-pinging-readout" precedence="medium">
        {css}
      </style>
      <span className="cool-pinging-readout-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
