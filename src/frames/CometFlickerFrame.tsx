'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-comet-flicker-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-comet-flicker-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-comet-flicker-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-comet-flicker-frame-angle),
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
.cool-comet-flicker-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-comet-flicker-frame-turn var(--time) linear infinite,
    cool-comet-flicker-frame-flick 2.3s steps(1) infinite;
}
@keyframes cool-comet-flicker-frame-turn {
  to {
    --cool-comet-flicker-frame-angle: 360deg;
  }
}
@keyframes cool-comet-flicker-frame-flick {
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
  .cool-comet-flicker-frame,
  .cool-comet-flicker-frame *,
  .cool-comet-flicker-frame::before,
  .cool-comet-flicker-frame::after,
  .cool-comet-flicker-frame *::before,
  .cool-comet-flicker-frame *::after {
    animation: none !important;
  }
}
`

export interface CometFlickerFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A comet with a long tail that flickers like a loose wire, around whatever you wrap. */
export function CometFlickerFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: CometFlickerFrameProps) {
  return (
    <div
      className="cool-comet-flicker-frame"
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
      <style href="cool-comet-flicker-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
