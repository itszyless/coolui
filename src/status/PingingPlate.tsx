'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-pinging-plate {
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
.cool-pinging-plate-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-pinging-plate-dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--color);
  animation: cool-pinging-plate-go 1.6s ease-out infinite;
}
@keyframes cool-pinging-plate-go {
  from {
    opacity: 0.7;
  }
  to {
    scale: 3.2;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-pinging-plate,
  .cool-pinging-plate *,
  .cool-pinging-plate::before,
  .cool-pinging-plate::after,
  .cool-pinging-plate *::before,
  .cool-pinging-plate *::after {
    animation: none !important;
  }
}
`

export interface PingingPlateProps {
  children: ReactNode
  color?: string
}

/** A dot that sends out rings on a solid dark plate. The words carry the meaning, the signal is decoration. */
export function PingingPlate({ children, color = '#4ade80' }: PingingPlateProps) {
  return (
    <span className="cool-pinging-plate" style={{ '--color': color } as CSSProperties}>
      <style href="cool-pinging-plate" precedence="medium">
        {css}
      </style>
      <span className="cool-pinging-plate-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
