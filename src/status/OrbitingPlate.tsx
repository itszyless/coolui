'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-orbiting-plate {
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
.cool-orbiting-plate-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-orbiting-plate-dot {
  margin: 0 4px;
}
.cool-orbiting-plate-dot::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 3px;
  margin: -1.5px;
  border-radius: 50%;
  background: currentColor;
  animation: cool-orbiting-plate-go 1.8s linear infinite;
}
@keyframes cool-orbiting-plate-go {
  from {
    transform: rotate(0) translateX(8px);
  }
  to {
    transform: rotate(360deg) translateX(8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-orbiting-plate,
  .cool-orbiting-plate *,
  .cool-orbiting-plate::before,
  .cool-orbiting-plate::after,
  .cool-orbiting-plate *::before,
  .cool-orbiting-plate *::after {
    animation: none !important;
  }
}
`

export interface OrbitingPlateProps {
  children: ReactNode
  color?: string
}

/** A dot with its own moon on a solid dark plate. The words carry the meaning, the signal is decoration. */
export function OrbitingPlate({ children, color = '#4ade80' }: OrbitingPlateProps) {
  return (
    <span className="cool-orbiting-plate" style={{ '--color': color } as CSSProperties}>
      <style href="cool-orbiting-plate" precedence="medium">
        {css}
      </style>
      <span className="cool-orbiting-plate-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
