'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-trio-sway-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-trio-sway-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-trio-sway-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-trio-sway-frame-angle),
    transparent 0 84deg,
    var(--color) 112deg,
    #fff 118deg,
    transparent 120deg
  );
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}
.cool-trio-sway-frame[data-active]::after {
  opacity: 1;
  animation: cool-trio-sway-frame-turn var(--time) ease-in-out infinite alternate;
}
@keyframes cool-trio-sway-frame-turn {
  to {
    --cool-trio-sway-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-trio-sway-frame,
  .cool-trio-sway-frame *,
  .cool-trio-sway-frame::before,
  .cool-trio-sway-frame::after,
  .cool-trio-sway-frame *::before,
  .cool-trio-sway-frame *::after {
    animation: none !important;
  }
}
`

export interface TrioSwayFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Three short sparks that sways back and forth, around whatever you wrap. */
export function TrioSwayFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: TrioSwayFrameProps) {
  return (
    <div
      className="cool-trio-sway-frame"
      data-active={active || undefined}
      style={
        {
          '--color': color,
          '--time': `${duration}s`,
          '--radius': `${radius}px`,
          '--width': `${width}px`,
        } as CSSProperties
      }
    >
      <style href="cool-trio-sway-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
