'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-orbiting-chip {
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
.cool-orbiting-chip-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-orbiting-chip-dot {
  margin: 0 4px;
}
.cool-orbiting-chip-dot::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 3px;
  margin: -1.5px;
  border-radius: 50%;
  background: currentColor;
  animation: cool-orbiting-chip-go 1.8s linear infinite;
}
@keyframes cool-orbiting-chip-go {
  from {
    transform: rotate(0) translateX(8px);
  }
  to {
    transform: rotate(360deg) translateX(8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-orbiting-chip,
  .cool-orbiting-chip *,
  .cool-orbiting-chip::before,
  .cool-orbiting-chip::after,
  .cool-orbiting-chip *::before,
  .cool-orbiting-chip *::after {
    animation: none !important;
  }
}
`

export interface OrbitingChipProps {
  children: ReactNode
  color?: string
}

/** A dot with its own moon in an outlined chip. The words carry the meaning, the signal is decoration. */
export function OrbitingChip({ children, color = '#4ade80' }: OrbitingChipProps) {
  return (
    <span className="cool-orbiting-chip" style={{ '--color': color } as CSSProperties}>
      <style href="cool-orbiting-chip" precedence="medium">
        {css}
      </style>
      <span className="cool-orbiting-chip-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
