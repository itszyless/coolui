'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-twin-tick-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-twin-tick-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-twin-tick-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-twin-tick-frame-angle),
    transparent 30%,
    var(--color) 47%,
    transparent 50% 80%,
    var(--color) 97%,
    transparent
  );
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}
.cool-twin-tick-frame[data-active]::after {
  opacity: 1;
  animation: cool-twin-tick-frame-turn calc(var(--time) * 2) steps(24) infinite;
}
@keyframes cool-twin-tick-frame-turn {
  to {
    --cool-twin-tick-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-twin-tick-frame,
  .cool-twin-tick-frame *,
  .cool-twin-tick-frame::before,
  .cool-twin-tick-frame::after,
  .cool-twin-tick-frame *::before,
  .cool-twin-tick-frame *::after {
    animation: none !important;
  }
}
`

export interface TwinTickFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Two lights facing each other that ticks round like a clock hand, around whatever you wrap. */
export function TwinTickFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: TwinTickFrameProps) {
  return (
    <div
      className="cool-twin-tick-frame"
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
      <style href="cool-twin-tick-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
