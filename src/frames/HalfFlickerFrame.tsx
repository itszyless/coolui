'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-half-flicker-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-half-flicker-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-half-flicker-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-half-flicker-frame-angle),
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
.cool-half-flicker-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-half-flicker-frame-turn var(--time) linear infinite,
    cool-half-flicker-frame-flick 2.3s steps(1) infinite;
}
@keyframes cool-half-flicker-frame-turn {
  to {
    --cool-half-flicker-frame-angle: 360deg;
  }
}
@keyframes cool-half-flicker-frame-flick {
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
  .cool-half-flicker-frame,
  .cool-half-flicker-frame *,
  .cool-half-flicker-frame::before,
  .cool-half-flicker-frame::after,
  .cool-half-flicker-frame *::before,
  .cool-half-flicker-frame *::after {
    animation: none !important;
  }
}
`

export interface HalfFlickerFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A line that is half there that flickers like a loose wire, around whatever you wrap. */
export function HalfFlickerFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: HalfFlickerFrameProps) {
  return (
    <div
      className="cool-half-flicker-frame"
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
      <style href="cool-half-flicker-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
