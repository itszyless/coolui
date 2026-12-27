'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-trio-breath-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-trio-breath-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-trio-breath-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-trio-breath-frame-angle),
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
.cool-trio-breath-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-trio-breath-frame-turn calc(var(--time) * 3) linear infinite,
    cool-trio-breath-frame-breathe var(--time) ease-in-out infinite;
}
@keyframes cool-trio-breath-frame-turn {
  to {
    --cool-trio-breath-frame-angle: 360deg;
  }
}
@keyframes cool-trio-breath-frame-breathe {
  50% {
    opacity: 0.15;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-trio-breath-frame,
  .cool-trio-breath-frame *,
  .cool-trio-breath-frame::before,
  .cool-trio-breath-frame::after,
  .cool-trio-breath-frame *::before,
  .cool-trio-breath-frame *::after {
    animation: none !important;
  }
}
`

export interface TrioBreathFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Three short sparks that turns while it breathes, around whatever you wrap. */
export function TrioBreathFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: TrioBreathFrameProps) {
  return (
    <div
      className="cool-trio-breath-frame"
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
      <style href="cool-trio-breath-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
