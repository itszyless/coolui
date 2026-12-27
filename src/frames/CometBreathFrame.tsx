'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-comet-breath-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-comet-breath-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-comet-breath-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-comet-breath-frame-angle),
    transparent 40%,
    var(--color) 88%,
    #fff 97%,
    transparent
  );
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}
.cool-comet-breath-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-comet-breath-frame-turn calc(var(--time) * 3) linear infinite,
    cool-comet-breath-frame-breathe var(--time) ease-in-out infinite;
}
@keyframes cool-comet-breath-frame-turn {
  to {
    --cool-comet-breath-frame-angle: 360deg;
  }
}
@keyframes cool-comet-breath-frame-breathe {
  50% {
    opacity: 0.15;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-comet-breath-frame,
  .cool-comet-breath-frame *,
  .cool-comet-breath-frame::before,
  .cool-comet-breath-frame::after,
  .cool-comet-breath-frame *::before,
  .cool-comet-breath-frame *::after {
    animation: none !important;
  }
}
`

export interface CometBreathFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A comet with a long tail that turns while it breathes, around whatever you wrap. */
export function CometBreathFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: CometBreathFrameProps) {
  return (
    <div
      className="cool-comet-breath-frame"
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
      <style href="cool-comet-breath-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
