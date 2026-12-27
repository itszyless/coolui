'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-half-laps-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-half-laps-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-half-laps-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-half-laps-frame-angle),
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
.cool-half-laps-frame[data-active]::after {
  opacity: 1;
  animation: cool-half-laps-frame-turn var(--time) linear infinite;
}
@keyframes cool-half-laps-frame-turn {
  to {
    --cool-half-laps-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-half-laps-frame,
  .cool-half-laps-frame *,
  .cool-half-laps-frame::before,
  .cool-half-laps-frame::after,
  .cool-half-laps-frame *::before,
  .cool-half-laps-frame *::after {
    animation: none !important;
  }
}
`

export interface HalfLapsFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A line that is half there that runs steady laps, around whatever you wrap. */
export function HalfLapsFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: HalfLapsFrameProps) {
  return (
    <div
      className="cool-half-laps-frame"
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
      <style href="cool-half-laps-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
