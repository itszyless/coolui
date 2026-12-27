'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-orbiting-note {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  color: #d4d4d8;
}
.cool-orbiting-note-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-orbiting-note-dot {
  margin: 0 4px;
}
.cool-orbiting-note-dot::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 3px;
  margin: -1.5px;
  border-radius: 50%;
  background: currentColor;
  animation: cool-orbiting-note-go 1.8s linear infinite;
}
@keyframes cool-orbiting-note-go {
  from {
    transform: rotate(0) translateX(8px);
  }
  to {
    transform: rotate(360deg) translateX(8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-orbiting-note,
  .cool-orbiting-note *,
  .cool-orbiting-note::before,
  .cool-orbiting-note::after,
  .cool-orbiting-note *::before,
  .cool-orbiting-note *::after {
    animation: none !important;
  }
}
`

export interface OrbitingNoteProps {
  children: ReactNode
  color?: string
}

/** A dot with its own moon beside plain text. The words carry the meaning, the signal is decoration. */
export function OrbitingNote({ children, color = '#4ade80' }: OrbitingNoteProps) {
  return (
    <span className="cool-orbiting-note" style={{ '--color': color } as CSSProperties}>
      <style href="cool-orbiting-note" precedence="medium">
        {css}
      </style>
      <span className="cool-orbiting-note-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
