'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-typing-readout {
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
.cool-typing-readout-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-typing-readout-dot {
  width: 4px;
  height: 4px;
  margin: 0 7px;
  background: none;
  animation: cool-typing-readout-go 1.2s infinite;
  box-shadow:
    -6px 0 var(--color),
    0 0 var(--color),
    6px 0 var(--color);
}
@keyframes cool-typing-readout-go {
  0%,
  60%,
  100% {
    box-shadow:
      -6px 0 var(--color),
      0 0 var(--color),
      6px 0 var(--color);
  }
  15% {
    box-shadow:
      -6px -4px var(--color),
      0 0 var(--color),
      6px 0 var(--color);
  }
  30% {
    box-shadow:
      -6px 0 var(--color),
      0 -4px var(--color),
      6px 0 var(--color);
  }
  45% {
    box-shadow:
      -6px 0 var(--color),
      0 0 var(--color),
      6px -4px var(--color);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-typing-readout,
  .cool-typing-readout *,
  .cool-typing-readout::before,
  .cool-typing-readout::after,
  .cool-typing-readout *::before,
  .cool-typing-readout *::after {
    animation: none !important;
  }
}
`

export interface TypingReadoutProps {
  children: ReactNode
  color?: string
}

/** Three dots taking turns as a machine readout. The words carry the meaning, the signal is decoration. */
export function TypingReadout({ children, color = '#4ade80' }: TypingReadoutProps) {
  return (
    <span className="cool-typing-readout" style={{ '--color': color } as CSSProperties}>
      <style href="cool-typing-readout" precedence="medium">
        {css}
      </style>
      <span className="cool-typing-readout-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
