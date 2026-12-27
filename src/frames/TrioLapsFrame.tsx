'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-trio-laps-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-trio-laps-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-trio-laps-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-trio-laps-frame-angle),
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
.cool-trio-laps-frame[data-active]::after {
  opacity: 1;
  animation: cool-trio-laps-frame-turn var(--time) linear infinite;
}
@keyframes cool-trio-laps-frame-turn {
  to {
    --cool-trio-laps-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-trio-laps-frame,
  .cool-trio-laps-frame *,
  .cool-trio-laps-frame::before,
  .cool-trio-laps-frame::after,
  .cool-trio-laps-frame *::before,
  .cool-trio-laps-frame *::after {
    animation: none !important;
  }
}
`

export interface TrioLapsFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Three short sparks that runs steady laps, around whatever you wrap. */
export function TrioLapsFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: TrioLapsFrameProps) {
  return (
    <div
      className="cool-trio-laps-frame"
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
      <style href="cool-trio-laps-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
