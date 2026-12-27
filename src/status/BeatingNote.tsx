'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-beating-note {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  color: #d4d4d8;
}
.cool-beating-note-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-beating-note-dot {
  animation: cool-beating-note-go 1.3s ease-in-out infinite;
}
@keyframes cool-beating-note-go {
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
  .cool-beating-note,
  .cool-beating-note *,
  .cool-beating-note::before,
  .cool-beating-note::after,
  .cool-beating-note *::before,
  .cool-beating-note *::after {
    animation: none !important;
  }
}
`

export interface BeatingNoteProps {
  children: ReactNode
  color?: string
}

/** A dot with a heartbeat beside plain text. The words carry the meaning, the signal is decoration. */
export function BeatingNote({ children, color = '#4ade80' }: BeatingNoteProps) {
  return (
    <span className="cool-beating-note" style={{ '--color': color } as CSSProperties}>
      <style href="cool-beating-note" precedence="medium">
        {css}
      </style>
      <span className="cool-beating-note-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
