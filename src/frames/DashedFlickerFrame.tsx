'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-dashed-flicker-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-dashed-flicker-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-dashed-flicker-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-dashed-flicker-frame-angle),
    var(--color) 0 12deg,
    transparent 12deg 24deg
  );
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}
.cool-dashed-flicker-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-dashed-flicker-frame-turn var(--time) linear infinite,
    cool-dashed-flicker-frame-flick 2.3s steps(1) infinite;
}
@keyframes cool-dashed-flicker-frame-turn {
  to {
    --cool-dashed-flicker-frame-angle: 360deg;
  }
}
@keyframes cool-dashed-flicker-frame-flick {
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
  .cool-dashed-flicker-frame,
  .cool-dashed-flicker-frame *,
  .cool-dashed-flicker-frame::before,
  .cool-dashed-flicker-frame::after,
  .cool-dashed-flicker-frame *::before,
  .cool-dashed-flicker-frame *::after {
    animation: none !important;
  }
}
`

export interface DashedFlickerFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A dashed line that flickers like a loose wire, around whatever you wrap. */
export function DashedFlickerFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: DashedFlickerFrameProps) {
  return (
    <div
      className="cool-dashed-flicker-frame"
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
      <style href="cool-dashed-flicker-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
