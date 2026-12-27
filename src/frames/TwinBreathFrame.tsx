'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-twin-breath-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-twin-breath-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-twin-breath-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-twin-breath-frame-angle),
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
.cool-twin-breath-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-twin-breath-frame-turn calc(var(--time) * 3) linear infinite,
    cool-twin-breath-frame-breathe var(--time) ease-in-out infinite;
}
@keyframes cool-twin-breath-frame-turn {
  to {
    --cool-twin-breath-frame-angle: 360deg;
  }
}
@keyframes cool-twin-breath-frame-breathe {
  50% {
    opacity: 0.15;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-twin-breath-frame,
  .cool-twin-breath-frame *,
  .cool-twin-breath-frame::before,
  .cool-twin-breath-frame::after,
  .cool-twin-breath-frame *::before,
  .cool-twin-breath-frame *::after {
    animation: none !important;
  }
}
`

export interface TwinBreathFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Two lights facing each other that turns while it breathes, around whatever you wrap. */
export function TwinBreathFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: TwinBreathFrameProps) {
  return (
    <div
      className="cool-twin-breath-frame"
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
      <style href="cool-twin-breath-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
