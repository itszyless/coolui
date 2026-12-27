'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-morse-flicker-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-morse-flicker-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-morse-flicker-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-morse-flicker-frame-angle),
    var(--color) 0 3%,
    transparent 0 6%,
    var(--color) 0 16%,
    transparent 0 19%,
    var(--color) 0 22%,
    transparent 0 30%,
    var(--color) 0 45%,
    transparent 0 50%,
    var(--color) 0 53%,
    transparent 0 56%,
    var(--color) 0 66%,
    transparent 0 69%,
    var(--color) 0 72%,
    transparent 0 80%,
    var(--color) 0 95%,
    transparent 0
  );
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}
.cool-morse-flicker-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-morse-flicker-frame-turn var(--time) linear infinite,
    cool-morse-flicker-frame-flick 2.3s steps(1) infinite;
}
@keyframes cool-morse-flicker-frame-turn {
  to {
    --cool-morse-flicker-frame-angle: 360deg;
  }
}
@keyframes cool-morse-flicker-frame-flick {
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
  .cool-morse-flicker-frame,
  .cool-morse-flicker-frame *,
  .cool-morse-flicker-frame::before,
  .cool-morse-flicker-frame::after,
  .cool-morse-flicker-frame *::before,
  .cool-morse-flicker-frame *::after {
    animation: none !important;
  }
}
`

export interface MorseFlickerFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Dots and dashes that flickers like a loose wire, around whatever you wrap. */
export function MorseFlickerFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: MorseFlickerFrameProps) {
  return (
    <div
      className="cool-morse-flicker-frame"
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
      <style href="cool-morse-flicker-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
