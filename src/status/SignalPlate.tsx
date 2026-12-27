'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-signal-plate {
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
.cool-signal-plate-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-signal-plate-dot {
  width: 13px;
  height: 11px;
  border-radius: 0;
  background:
    linear-gradient(var(--color) 0 0) 0 100% / 3px 4px,
    linear-gradient(var(--color) 0 0) 50% 100% / 3px 7px,
    linear-gradient(var(--color) 0 0) 100% 100% / 3px 11px;
  background-repeat: no-repeat;
  animation: cool-signal-plate-go 1.6s steps(1) infinite;
}
@keyframes cool-signal-plate-go {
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
  .cool-signal-plate,
  .cool-signal-plate *,
  .cool-signal-plate::before,
  .cool-signal-plate::after,
  .cool-signal-plate *::before,
  .cool-signal-plate *::after {
    animation: none !important;
  }
}
`

export interface SignalPlateProps {
  children: ReactNode
  color?: string
}

/** Three bars finding a signal on a solid dark plate. The words carry the meaning, the signal is decoration. */
export function SignalPlate({ children, color = '#4ade80' }: SignalPlateProps) {
  return (
    <span className="cool-signal-plate" style={{ '--color': color } as CSSProperties}>
      <style href="cool-signal-plate" precedence="medium">
        {css}
      </style>
      <span className="cool-signal-plate-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
