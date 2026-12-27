'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-orbiting-readout {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  padding: 4px 9px;
  border-left: 2px solid var(--color);
  background: rgba(255, 255, 255, 0.04);
  color: #e4e4e7;
  font-family: ui-monospace, Menlo, monospace;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.cool-orbiting-readout-dot {
  position: relative;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color);
}
.cool-orbiting-readout-dot {
  margin: 0 4px;
}
.cool-orbiting-readout-dot::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 3px;
  height: 3px;
  margin: -1.5px;
  border-radius: 50%;
  background: currentColor;
  animation: cool-orbiting-readout-go 1.8s linear infinite;
}
@keyframes cool-orbiting-readout-go {
  from {
    transform: rotate(0) translateX(8px);
  }
  to {
    transform: rotate(360deg) translateX(8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-orbiting-readout,
  .cool-orbiting-readout *,
  .cool-orbiting-readout::before,
  .cool-orbiting-readout::after,
  .cool-orbiting-readout *::before,
  .cool-orbiting-readout *::after {
    animation: none !important;
  }
}
`

export interface OrbitingReadoutProps {
  children: ReactNode
  color?: string
}

/** A dot with its own moon as a machine readout. The words carry the meaning, the signal is decoration. */
export function OrbitingReadout({ children, color = '#4ade80' }: OrbitingReadoutProps) {
  return (
    <span className="cool-orbiting-readout" style={{ '--color': color } as CSSProperties}>
      <style href="cool-orbiting-readout" precedence="medium">
        {css}
      </style>
      <span className="cool-orbiting-readout-dot" aria-hidden="true" />
      {children}
    </span>
  )
}
