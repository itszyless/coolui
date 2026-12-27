'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-turning-note {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  color: #d4d4d8;
}
.cool-turning-note-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-turning-note-dot {
  width: 11px;
  height: 11px;
  background: none;
  box-sizing: border-box;
  border: 2px solid color-mix(in srgb, var(--color) 28%, transparent);
  border-top-color: var(--color);
  animation: cool-turning-note-go 0.8s linear infinite;
}
@keyframes cool-turning-note-go {
  to {
    rotate: 360deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-turning-note,
  .cool-turning-note *,
  .cool-turning-note::before,
  .cool-turning-note::after,
  .cool-turning-note *::before,
  .cool-turning-note *::after {
    animation: none !important;
  }
}
`

export interface TurningNoteProps {
  children: ReactNode
  color?: string
}

/** An arc that keeps turning beside plain text. The words carry the meaning, the signal is decoration. */
export function TurningNote({ children, color = '#4ade80' }: TurningNoteProps) {
  return (
    <span className="cool-turning-note" style={{ '--color': color } as CSSProperties}>
      <style href="cool-turning-note" precedence="medium">
        {css}
      </style>
      <span className="cool-turning-note-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
