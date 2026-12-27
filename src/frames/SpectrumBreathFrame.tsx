'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-spectrum-breath-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-spectrum-breath-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-spectrum-breath-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-spectrum-breath-frame-angle),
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
.cool-spectrum-breath-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-spectrum-breath-frame-turn calc(var(--time) * 3) linear infinite,
    cool-spectrum-breath-frame-breathe var(--time) ease-in-out infinite;
}
@keyframes cool-spectrum-breath-frame-turn {
  to {
    --cool-spectrum-breath-frame-angle: 360deg;
  }
}
@keyframes cool-spectrum-breath-frame-breathe {
  50% {
    opacity: 0.15;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-spectrum-breath-frame,
  .cool-spectrum-breath-frame *,
  .cool-spectrum-breath-frame::before,
  .cool-spectrum-breath-frame::after,
  .cool-spectrum-breath-frame *::before,
  .cool-spectrum-breath-frame *::after {
    animation: none !important;
  }
}
`

export interface SpectrumBreathFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A full band of colour that turns while it breathes, around whatever you wrap. */
export function SpectrumBreathFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: SpectrumBreathFrameProps) {
  return (
    <div
      className="cool-spectrum-breath-frame"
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
      <style href="cool-spectrum-breath-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
