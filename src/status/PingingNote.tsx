'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-pinging-note {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  color: #d4d4d8;
}
.cool-pinging-note-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-pinging-note-dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--color);
  animation: cool-pinging-note-go 1.6s ease-out infinite;
}
@keyframes cool-pinging-note-go {
  from {
    opacity: 0.7;
  }
  to {
    scale: 3.2;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pinging-note,
  .cool-pinging-note *,
  .cool-pinging-note::before,
  .cool-pinging-note::after,
  .cool-pinging-note *::before,
  .cool-pinging-note *::after {
    animation: none !important;
  }
}
`

export interface PingingNoteProps {
  children: ReactNode
  color?: string
}

/** A dot that sends out rings beside plain text. The words carry the meaning, the signal is decoration. */
export function PingingNote({ children, color = '#4ade80' }: PingingNoteProps) {
  return (
    <span className="cool-pinging-note" style={{ '--color': color } as CSSProperties}>
      <style href="cool-pinging-note" precedence="medium">
        {css}
      </style>
      <span className="cool-pinging-note-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
