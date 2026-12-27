'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-twin-flicker-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-twin-flicker-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-twin-flicker-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-twin-flicker-frame-angle),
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
.cool-twin-flicker-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-twin-flicker-frame-turn var(--time) linear infinite,
    cool-twin-flicker-frame-flick 2.3s steps(1) infinite;
}
@keyframes cool-twin-flicker-frame-turn {
  to {
    --cool-twin-flicker-frame-angle: 360deg;
  }
}
@keyframes cool-twin-flicker-frame-flick {
  0%,
  100% {
    opacity: 1;
  }
  42% {
    opacity: 0.2;
  }
  45% {
    opacity: 0.9;
  }
  48% {
    opacity: 0.1;
  }
  52% {
    opacity: 1;
  }
  78% {
    opacity: 0.5;
  }
  81% {
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-twin-flicker-frame,
  .cool-twin-flicker-frame *,
  .cool-twin-flicker-frame::before,
  .cool-twin-flicker-frame::after,
  .cool-twin-flicker-frame *::before,
  .cool-twin-flicker-frame *::after {
    animation: none !important;
  }
}
`

export interface TwinFlickerFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Two lights facing each other that flickers like a loose wire, around whatever you wrap. */
export function TwinFlickerFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: TwinFlickerFrameProps) {
  return (
    <div
      className="cool-twin-flicker-frame"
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
      <style href="cool-twin-flicker-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
