'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-morse-rush-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-morse-rush-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-morse-rush-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-morse-rush-frame-angle),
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
.cool-morse-rush-frame[data-active]::after {
  opacity: 1;
  animation: cool-morse-rush-frame-turn var(--time) cubic-bezier(0.85, 0, 0.15, 1) infinite;
}
@keyframes cool-morse-rush-frame-turn {
  to {
    --cool-morse-rush-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-morse-rush-frame,
  .cool-morse-rush-frame *,
  .cool-morse-rush-frame::before,
  .cool-morse-rush-frame::after,
  .cool-morse-rush-frame *::before,
  .cool-morse-rush-frame *::after {
    animation: none !important;
  }
}
`

export interface MorseRushFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** Dots and dashes that rushes round, then rests, around whatever you wrap. */
export function MorseRushFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: MorseRushFrameProps) {
  return (
    <div
      className="cool-morse-rush-frame"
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
      <style href="cool-morse-rush-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
