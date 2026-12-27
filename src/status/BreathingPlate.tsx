'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-breathing-plate {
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
.cool-breathing-plate-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-breathing-plate-dot {
  animation: cool-breathing-plate-go 2.4s ease-in-out infinite;
}
@keyframes cool-breathing-plate-go {
  50% {
    opacity: 0.3;
    scale: 0.75;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-breathing-plate,
  .cool-breathing-plate *,
  .cool-breathing-plate::before,
  .cool-breathing-plate::after,
  .cool-breathing-plate *::before,
  .cool-breathing-plate *::after {
    animation: none !important;
  }
}
`

export interface BreathingPlateProps {
  children: ReactNode
  color?: string
}

/** A dot that breathes on a solid dark plate. The words carry the meaning, the signal is decoration. */
export function BreathingPlate({ children, color = '#4ade80' }: BreathingPlateProps) {
  return (
    <span className="cool-breathing-plate" style={{ '--color': color } as CSSProperties}>
      <style href="cool-breathing-plate" precedence="medium">
        {css}
      </style>
      <span className="cool-breathing-plate-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
