'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-signal-pill {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  padding: 6px 13px 6px 11px;
  border-radius: 20px;
  background: color-mix(in srgb, var(--color) 14%, transparent);
  color: var(--color);
}
.cool-signal-pill-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-signal-pill-dot {
  width: 13px;
  height: 11px;
  border-radius: 0;
  background:
    linear-gradient(var(--color) 0 0) 0 100% / 3px 4px,
    linear-gradient(var(--color) 0 0) 50% 100% / 3px 7px,
    linear-gradient(var(--color) 0 0) 100% 100% / 3px 11px;
  background-repeat: no-repeat;
  animation: cool-signal-pill-go 1.6s steps(1) infinite;
}
@keyframes cool-signal-pill-go {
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
  .cool-signal-pill,
  .cool-signal-pill *,
  .cool-signal-pill::before,
  .cool-signal-pill::after,
  .cool-signal-pill *::before,
  .cool-signal-pill *::after {
    animation: none !important;
  }
}
`

export interface SignalPillProps {
  children: ReactNode
  color?: string
}

/** Three bars finding a signal in a tinted pill. The words carry the meaning, the signal is decoration. */
export function SignalPill({ children, color = '#4ade80' }: SignalPillProps) {
  return (
    <span className="cool-signal-pill" style={{ '--color': color } as CSSProperties}>
      <style href="cool-signal-pill" precedence="medium">
        {css}
      </style>
      <span className="cool-signal-pill-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
