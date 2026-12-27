'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-twin-rush-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-twin-rush-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-twin-rush-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-twin-rush-frame-angle),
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
.cool-twin-rush-frame[data-active]::after {
  opacity: 1;
  animation: cool-twin-rush-frame-turn var(--time) cubic-bezier(0.85, 0, 0.15, 1) infinite;
}
@keyframes cool-twin-rush-frame-turn {
  to {
    --cool-twin-rush-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-twin-rush-frame,
  .cool-twin-rush-frame *,
  .cool-twin-rush-frame::before,
  .cool-twin-rush-frame::after,
  .cool-twin-rush-frame *::before,
  .cool-twin-rush-frame *::after {
    animation: none !important;
  }
}
`

export interface TwinRushFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Two lights facing each other that rushes round, then rests, around whatever you wrap. */
export function TwinRushFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: TwinRushFrameProps) {
  return (
    <div
      className="cool-twin-rush-frame"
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
      <style href="cool-twin-rush-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
