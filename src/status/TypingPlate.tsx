'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-typing-plate {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  padding: 8px 14px 8px 12px;
  border-radius: 12px;
  background: #232328;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 6px 16px -8px #000;
  color: #f4f4f5;
}
.cool-typing-plate-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-typing-plate-dot {
  width: 4px;
  height: 4px;
  margin: 0 7px;
  background: none;
  animation: cool-typing-plate-go 1.2s infinite;
  box-shadow:
    -6px 0 var(--color),
    0 0 var(--color),
    6px 0 var(--color);
}
@keyframes cool-typing-plate-go {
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
  .cool-typing-plate,
  .cool-typing-plate *,
  .cool-typing-plate::before,
  .cool-typing-plate::after,
  .cool-typing-plate *::before,
  .cool-typing-plate *::after {
    animation: none !important;
  }
}
`

export interface TypingPlateProps {
  children: ReactNode
  color?: string
}

/** Three dots taking turns on a solid dark plate. The words carry the meaning, the signal is decoration. */
export function TypingPlate({ children, color = '#4ade80' }: TypingPlateProps) {
  return (
    <span className="cool-typing-plate" style={{ '--color': color } as CSSProperties}>
      <style href="cool-typing-plate" precedence="medium">
        {css}
      </style>
      <span className="cool-typing-plate-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
