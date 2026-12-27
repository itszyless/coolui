'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-breathing-readout {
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
.cool-breathing-readout-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-breathing-readout-dot {
  animation: cool-breathing-readout-go 2.4s ease-in-out infinite;
}
@keyframes cool-breathing-readout-go {
  50% {
    opacity: 0.3;
    scale: 0.75;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-breathing-readout,
  .cool-breathing-readout *,
  .cool-breathing-readout::before,
  .cool-breathing-readout::after,
  .cool-breathing-readout *::before,
  .cool-breathing-readout *::after {
    animation: none !important;
  }
}
`

export interface BreathingReadoutProps {
  children: ReactNode
  color?: string
}

/** A dot that breathes as a machine readout. The words carry the meaning, the signal is decoration. */
export function BreathingReadout({ children, color = '#4ade80' }: BreathingReadoutProps) {
  return (
    <span className="cool-breathing-readout" style={{ '--color': color } as CSSProperties}>
      <style href="cool-breathing-readout" precedence="medium">
        {css}
      </style>
      <span className="cool-breathing-readout-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
