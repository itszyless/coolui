'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-typing-pill {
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
.cool-typing-pill-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-typing-pill-dot {
  width: 4px;
  height: 4px;
  margin: 0 7px;
  background: none;
  animation: cool-typing-pill-go 1.2s infinite;
  box-shadow:
    -6px 0 var(--color),
    0 0 var(--color),
    6px 0 var(--color);
}
@keyframes cool-typing-pill-go {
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
  .cool-typing-pill,
  .cool-typing-pill *,
  .cool-typing-pill::before,
  .cool-typing-pill::after,
  .cool-typing-pill *::before,
  .cool-typing-pill *::after {
    animation: none !important;
  }
}
`

export interface TypingPillProps {
  children: ReactNode
  color?: string
}

/** Three dots taking turns in a tinted pill. The words carry the meaning, the signal is decoration. */
export function TypingPill({ children, color = '#4ade80' }: TypingPillProps) {
  return (
    <span className="cool-typing-pill" style={{ '--color': color } as CSSProperties}>
      <style href="cool-typing-pill" precedence="medium">
        {css}
      </style>
      <span className="cool-typing-pill-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
