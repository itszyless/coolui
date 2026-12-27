'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-half-tick-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-half-tick-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-half-tick-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-half-tick-frame-angle),
    var(--color) 0 48%,
    transparent 50% 98%,
    var(--color)
  );
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}
.cool-half-tick-frame[data-active]::after {
  opacity: 1;
  animation: cool-half-tick-frame-turn calc(var(--time) * 2) steps(24) infinite;
}
@keyframes cool-half-tick-frame-turn {
  to {
    --cool-half-tick-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-half-tick-frame,
  .cool-half-tick-frame *,
  .cool-half-tick-frame::before,
  .cool-half-tick-frame::after,
  .cool-half-tick-frame *::before,
  .cool-half-tick-frame *::after {
    animation: none !important;
  }
}
`

export interface HalfTickFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A line that is half there that ticks round like a clock hand, around whatever you wrap. */
export function HalfTickFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: HalfTickFrameProps) {
  return (
    <div
      className="cool-half-tick-frame"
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
      <style href="cool-half-tick-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
