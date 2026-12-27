'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-half-breath-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-half-breath-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-half-breath-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-half-breath-frame-angle),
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
.cool-half-breath-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-half-breath-frame-turn calc(var(--time) * 3) linear infinite,
    cool-half-breath-frame-breathe var(--time) ease-in-out infinite;
}
@keyframes cool-half-breath-frame-turn {
  to {
    --cool-half-breath-frame-angle: 360deg;
  }
}
@keyframes cool-half-breath-frame-breathe {
  50% {
    opacity: 0.15;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-half-breath-frame,
  .cool-half-breath-frame *,
  .cool-half-breath-frame::before,
  .cool-half-breath-frame::after,
  .cool-half-breath-frame *::before,
  .cool-half-breath-frame *::after {
    animation: none !important;
  }
}
`

export interface HalfBreathFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A line that is half there that turns while it breathes, around whatever you wrap. */
export function HalfBreathFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: HalfBreathFrameProps) {
  return (
    <div
      className="cool-half-breath-frame"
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
      <style href="cool-half-breath-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
