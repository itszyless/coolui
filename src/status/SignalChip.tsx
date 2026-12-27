'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-signal-chip {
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
.cool-signal-chip-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-signal-chip-dot {
  width: 13px;
  height: 11px;
  border-radius: 0;
  background:
    linear-gradient(var(--color) 0 0) 0 100% / 3px 4px,
    linear-gradient(var(--color) 0 0) 50% 100% / 3px 7px,
    linear-gradient(var(--color) 0 0) 100% 100% / 3px 11px;
  background-repeat: no-repeat;
  animation: cool-signal-chip-go 1.6s steps(1) infinite;
}
@keyframes cool-signal-chip-go {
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
  .cool-signal-chip,
  .cool-signal-chip *,
  .cool-signal-chip::before,
  .cool-signal-chip::after,
  .cool-signal-chip *::before,
  .cool-signal-chip *::after {
    animation: none !important;
  }
}
`

export interface SignalChipProps {
  children: ReactNode
  color?: string
}

/** Three bars finding a signal in an outlined chip. The words carry the meaning, the signal is decoration. */
export function SignalChip({ children, color = '#4ade80' }: SignalChipProps) {
  return (
    <span className="cool-signal-chip" style={{ '--color': color } as CSSProperties}>
      <style href="cool-signal-chip" precedence="medium">
        {css}
      </style>
      <span className="cool-signal-chip-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
