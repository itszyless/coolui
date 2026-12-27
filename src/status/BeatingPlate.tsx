'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-beating-plate {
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
.cool-beating-plate-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-beating-plate-dot {
  animation: cool-beating-plate-go 1.3s ease-in-out infinite;
}
@keyframes cool-beating-plate-go {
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
  .cool-beating-plate,
  .cool-beating-plate *,
  .cool-beating-plate::before,
  .cool-beating-plate::after,
  .cool-beating-plate *::before,
  .cool-beating-plate *::after {
    animation: none !important;
  }
}
`

export interface BeatingPlateProps {
  children: ReactNode
  color?: string
}

/** A dot with a heartbeat on a solid dark plate. The words carry the meaning, the signal is decoration. */
export function BeatingPlate({ children, color = '#4ade80' }: BeatingPlateProps) {
  return (
    <span className="cool-beating-plate" style={{ '--color': color } as CSSProperties}>
      <style href="cool-beating-plate" precedence="medium">
        {css}
      </style>
      <span className="cool-beating-plate-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
