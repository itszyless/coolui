'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-half-rush-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-half-rush-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-half-rush-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-half-rush-frame-angle),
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
.cool-half-rush-frame[data-active]::after {
  opacity: 1;
  animation: cool-half-rush-frame-turn var(--time) cubic-bezier(0.85, 0, 0.15, 1) infinite;
}
@keyframes cool-half-rush-frame-turn {
  to {
    --cool-half-rush-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-half-rush-frame,
  .cool-half-rush-frame *,
  .cool-half-rush-frame::before,
  .cool-half-rush-frame::after,
  .cool-half-rush-frame *::before,
  .cool-half-rush-frame *::after {
    animation: none !important;
  }
}
`

export interface HalfRushFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A line that is half there that rushes round, then rests, around whatever you wrap. */
export function HalfRushFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: HalfRushFrameProps) {
  return (
    <div
      className="cool-half-rush-frame"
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
      <style href="cool-half-rush-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
