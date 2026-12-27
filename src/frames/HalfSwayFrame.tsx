'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-half-sway-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-half-sway-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-half-sway-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-half-sway-frame-angle),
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
.cool-half-sway-frame[data-active]::after {
  opacity: 1;
  animation: cool-half-sway-frame-turn var(--time) ease-in-out infinite alternate;
}
@keyframes cool-half-sway-frame-turn {
  to {
    --cool-half-sway-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-half-sway-frame,
  .cool-half-sway-frame *,
  .cool-half-sway-frame::before,
  .cool-half-sway-frame::after,
  .cool-half-sway-frame *::before,
  .cool-half-sway-frame *::after {
    animation: none !important;
  }
}
`

export interface HalfSwayFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A line that is half there that sways back and forth, around whatever you wrap. */
export function HalfSwayFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: HalfSwayFrameProps) {
  return (
    <div
      className="cool-half-sway-frame"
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
      <style href="cool-half-sway-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
