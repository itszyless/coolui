'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-typing-note {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  color: #d4d4d8;
}
.cool-typing-note-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-typing-note-dot {
  width: 4px;
  height: 4px;
  margin: 0 7px;
  background: none;
  animation: cool-typing-note-go 1.2s infinite;
  box-shadow:
    -6px 0 var(--color),
    0 0 var(--color),
    6px 0 var(--color);
}
@keyframes cool-typing-note-go {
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
  .cool-typing-note,
  .cool-typing-note *,
  .cool-typing-note::before,
  .cool-typing-note::after,
  .cool-typing-note *::before,
  .cool-typing-note *::after {
    animation: none !important;
  }
}
`

export interface TypingNoteProps {
  children: ReactNode
  color?: string
}

/** Three dots taking turns beside plain text. The words carry the meaning, the signal is decoration. */
export function TypingNote({ children, color = '#4ade80' }: TypingNoteProps) {
  return (
    <span className="cool-typing-note" style={{ '--color': color } as CSSProperties}>
      <style href="cool-typing-note" precedence="medium">
        {css}
      </style>
      <span className="cool-typing-note-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
