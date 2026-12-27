'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-spectrum-flicker-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-spectrum-flicker-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-spectrum-flicker-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-spectrum-flicker-frame-angle),
    #5eead4,
    #818cf8,
    #f472b6,
    #fbbf24,
    #5eead4
  );
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  opacity: 0;
  transition: opacity 0.5s;
  pointer-events: none;
}
.cool-spectrum-flicker-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-spectrum-flicker-frame-turn var(--time) linear infinite,
    cool-spectrum-flicker-frame-flick 2.3s steps(1) infinite;
}
@keyframes cool-spectrum-flicker-frame-turn {
  to {
    --cool-spectrum-flicker-frame-angle: 360deg;
  }
}
@keyframes cool-spectrum-flicker-frame-flick {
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
  .cool-spectrum-flicker-frame,
  .cool-spectrum-flicker-frame *,
  .cool-spectrum-flicker-frame::before,
  .cool-spectrum-flicker-frame::after,
  .cool-spectrum-flicker-frame *::before,
  .cool-spectrum-flicker-frame *::after {
    animation: none !important;
  }
}
`

export interface SpectrumFlickerFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A full band of colour that flickers like a loose wire, around whatever you wrap. */
export function SpectrumFlickerFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: SpectrumFlickerFrameProps) {
  return (
    <div
      className="cool-spectrum-flicker-frame"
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
      <style href="cool-spectrum-flicker-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
