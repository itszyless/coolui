'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-orbiting-pill {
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
.cool-orbiting-pill-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-orbiting-pill-dot {
  margin: 0 4px;
}
.cool-orbiting-pill-dot::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 3px;
  margin: -1.5px;
  border-radius: 50%;
  background: currentColor;
  animation: cool-orbiting-pill-go 1.8s linear infinite;
}
@keyframes cool-orbiting-pill-go {
  from {
    transform: rotate(0) translateX(8px);
  }
  to {
    transform: rotate(360deg) translateX(8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-orbiting-pill,
  .cool-orbiting-pill *,
  .cool-orbiting-pill::before,
  .cool-orbiting-pill::after,
  .cool-orbiting-pill *::before,
  .cool-orbiting-pill *::after {
    animation: none !important;
  }
}
`

export interface OrbitingPillProps {
  children: ReactNode
  color?: string
}

/** A dot with its own moon in a tinted pill. The words carry the meaning, the signal is decoration. */
export function OrbitingPill({ children, color = '#4ade80' }: OrbitingPillProps) {
  return (
    <span className="cool-orbiting-pill" style={{ '--color': color } as CSSProperties}>
      <style href="cool-orbiting-pill" precedence="medium">
        {css}
      </style>
      <span className="cool-orbiting-pill-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
