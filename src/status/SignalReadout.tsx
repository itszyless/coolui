'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-signal-readout {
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
.cool-signal-readout-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-signal-readout-dot {
  width: 13px;
  height: 11px;
  border-radius: 0;
  background:
    linear-gradient(var(--color) 0 0) 0 100% / 3px 4px,
    linear-gradient(var(--color) 0 0) 50% 100% / 3px 7px,
    linear-gradient(var(--color) 0 0) 100% 100% / 3px 11px;
  background-repeat: no-repeat;
  animation: cool-signal-readout-go 1.6s steps(1) infinite;
}
@keyframes cool-signal-readout-go {
  0% {
    background-size:
      3px 4px,
      3px 0,
      3px 0;
  }
  25% {
    background-size:
      3px 4px,
      3px 7px,
      3px 0;
  }
  50%,
  100% {
    background-size:
      3px 4px,
      3px 7px,
      3px 11px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-signal-readout,
  .cool-signal-readout *,
  .cool-signal-readout::before,
  .cool-signal-readout::after,
  .cool-signal-readout *::before,
  .cool-signal-readout *::after {
    animation: none !important;
  }
}
`

export interface SignalReadoutProps {
  children: ReactNode
  color?: string
}

/** Three bars finding a signal as a machine readout. The words carry the meaning, the signal is decoration. */
export function SignalReadout({ children, color = '#4ade80' }: SignalReadoutProps) {
  return (
    <span className="cool-signal-readout" style={{ '--color': color } as CSSProperties}>
      <style href="cool-signal-readout" precedence="medium">
        {css}
      </style>
      <span className="cool-signal-readout-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
