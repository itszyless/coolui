'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-typing-chip {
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
.cool-typing-chip-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-typing-chip-dot {
  width: 4px;
  height: 4px;
  margin: 0 7px;
  background: none;
  animation: cool-typing-chip-go 1.2s infinite;
  box-shadow:
    -6px 0 var(--color),
    0 0 var(--color),
    6px 0 var(--color);
}
@keyframes cool-typing-chip-go {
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
  .cool-typing-chip,
  .cool-typing-chip *,
  .cool-typing-chip::before,
  .cool-typing-chip::after,
  .cool-typing-chip *::before,
  .cool-typing-chip *::after {
    animation: none !important;
  }
}
`

export interface TypingChipProps {
  children: ReactNode
  color?: string
}

/** Three dots taking turns in an outlined chip. The words carry the meaning, the signal is decoration. */
export function TypingChip({ children, color = '#4ade80' }: TypingChipProps) {
  return (
    <span className="cool-typing-chip" style={{ '--color': color } as CSSProperties}>
      <style href="cool-typing-chip" precedence="medium">
        {css}
      </style>
      <span className="cool-typing-chip-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
