'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-twin-sway-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-twin-sway-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-twin-sway-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-twin-sway-frame-angle),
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
.cool-twin-sway-frame[data-active]::after {
  opacity: 1;
  animation: cool-twin-sway-frame-turn var(--time) ease-in-out infinite alternate;
}
@keyframes cool-twin-sway-frame-turn {
  to {
    --cool-twin-sway-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-twin-sway-frame,
  .cool-twin-sway-frame *,
  .cool-twin-sway-frame::before,
  .cool-twin-sway-frame::after,
  .cool-twin-sway-frame *::before,
  .cool-twin-sway-frame *::after {
    animation: none !important;
  }
}
`

export interface TwinSwayFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Two lights facing each other that sways back and forth, around whatever you wrap. */
export function TwinSwayFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: TwinSwayFrameProps) {
  return (
    <div
      className="cool-twin-sway-frame"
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
      <style href="cool-twin-sway-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
