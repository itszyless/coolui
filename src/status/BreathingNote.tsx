'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-breathing-note {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  color: #d4d4d8;
}
.cool-breathing-note-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-breathing-note-dot {
  animation: cool-breathing-note-go 2.4s ease-in-out infinite;
}
@keyframes cool-breathing-note-go {
  50% {
    opacity: 0.3;
    scale: 0.75;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-breathing-note,
  .cool-breathing-note *,
  .cool-breathing-note::before,
  .cool-breathing-note::after,
  .cool-breathing-note *::before,
  .cool-breathing-note *::after {
    animation: none !important;
  }
}
`

export interface BreathingNoteProps {
  children: ReactNode
  color?: string
}

/** A dot that breathes beside plain text. The words carry the meaning, the signal is decoration. */
export function BreathingNote({ children, color = '#4ade80' }: BreathingNoteProps) {
  return (
    <span className="cool-breathing-note" style={{ '--color': color } as CSSProperties}>
      <style href="cool-breathing-note" precedence="medium">
        {css}
      </style>
      <span className="cool-breathing-note-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
