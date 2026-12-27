'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-trio-rush-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-trio-rush-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-trio-rush-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-trio-rush-frame-angle),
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
.cool-trio-rush-frame[data-active]::after {
  opacity: 1;
  animation: cool-trio-rush-frame-turn var(--time) cubic-bezier(0.85, 0, 0.15, 1) infinite;
}
@keyframes cool-trio-rush-frame-turn {
  to {
    --cool-trio-rush-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-trio-rush-frame,
  .cool-trio-rush-frame *,
  .cool-trio-rush-frame::before,
  .cool-trio-rush-frame::after,
  .cool-trio-rush-frame *::before,
  .cool-trio-rush-frame *::after {
    animation: none !important;
  }
}
`

export interface TrioRushFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Three short sparks that rushes round, then rests, around whatever you wrap. */
export function TrioRushFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: TrioRushFrameProps) {
  return (
    <div
      className="cool-trio-rush-frame"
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
      <style href="cool-trio-rush-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
