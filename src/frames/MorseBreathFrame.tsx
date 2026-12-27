'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-morse-breath-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-morse-breath-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-morse-breath-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-morse-breath-frame-angle),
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
.cool-morse-breath-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-morse-breath-frame-turn calc(var(--time) * 3) linear infinite,
    cool-morse-breath-frame-breathe var(--time) ease-in-out infinite;
}
@keyframes cool-morse-breath-frame-turn {
  to {
    --cool-morse-breath-frame-angle: 360deg;
  }
}
@keyframes cool-morse-breath-frame-breathe {
  50% {
    opacity: 0.15;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-morse-breath-frame,
  .cool-morse-breath-frame *,
  .cool-morse-breath-frame::before,
  .cool-morse-breath-frame::after,
  .cool-morse-breath-frame *::before,
  .cool-morse-breath-frame *::after {
    animation: none !important;
  }
}
`

export interface MorseBreathFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Dots and dashes that turns while it breathes, around whatever you wrap. */
export function MorseBreathFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: MorseBreathFrameProps) {
  return (
    <div
      className="cool-morse-breath-frame"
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
      <style href="cool-morse-breath-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
