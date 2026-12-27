'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-spectrum-sway-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-spectrum-sway-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-spectrum-sway-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-spectrum-sway-frame-angle),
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
.cool-spectrum-sway-frame[data-active]::after {
  opacity: 1;
  animation: cool-spectrum-sway-frame-turn var(--time) ease-in-out infinite alternate;
}
@keyframes cool-spectrum-sway-frame-turn {
  to {
    --cool-spectrum-sway-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-spectrum-sway-frame,
  .cool-spectrum-sway-frame *,
  .cool-spectrum-sway-frame::before,
  .cool-spectrum-sway-frame::after,
  .cool-spectrum-sway-frame *::before,
  .cool-spectrum-sway-frame *::after {
    animation: none !important;
  }
}
`

export interface SpectrumSwayFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A full band of colour that sways back and forth, around whatever you wrap. */
export function SpectrumSwayFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: SpectrumSwayFrameProps) {
  return (
    <div
      className="cool-spectrum-sway-frame"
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
      <style href="cool-spectrum-sway-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
