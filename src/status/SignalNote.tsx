'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-signal-note {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  color: #d4d4d8;
}
.cool-signal-note-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-signal-note-dot {
  width: 13px;
  height: 11px;
  border-radius: 0;
  background:
    linear-gradient(var(--color) 0 0) 0 100% / 3px 4px,
    linear-gradient(var(--color) 0 0) 50% 100% / 3px 7px,
    linear-gradient(var(--color) 0 0) 100% 100% / 3px 11px;
  background-repeat: no-repeat;
  animation: cool-signal-note-go 1.6s steps(1) infinite;
}
@keyframes cool-signal-note-go {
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
  .cool-signal-note,
  .cool-signal-note *,
  .cool-signal-note::before,
  .cool-signal-note::after,
  .cool-signal-note *::before,
  .cool-signal-note *::after {
    animation: none !important;
  }
}
`

export interface SignalNoteProps {
  children: ReactNode
  color?: string
}

/** Three bars finding a signal beside plain text. The words carry the meaning, the signal is decoration. */
export function SignalNote({ children, color = '#4ade80' }: SignalNoteProps) {
  return (
    <span className="cool-signal-note" style={{ '--color': color } as CSSProperties}>
      <style href="cool-signal-note" precedence="medium">
        {css}
      </style>
      <span className="cool-signal-note-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
