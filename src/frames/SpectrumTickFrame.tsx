'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-spectrum-tick-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-spectrum-tick-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-spectrum-tick-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-spectrum-tick-frame-angle),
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
.cool-spectrum-tick-frame[data-active]::after {
  opacity: 1;
  animation: cool-spectrum-tick-frame-turn calc(var(--time) * 2) steps(24) infinite;
}
@keyframes cool-spectrum-tick-frame-turn {
  to {
    --cool-spectrum-tick-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-spectrum-tick-frame,
  .cool-spectrum-tick-frame *,
  .cool-spectrum-tick-frame::before,
  .cool-spectrum-tick-frame::after,
  .cool-spectrum-tick-frame *::before,
  .cool-spectrum-tick-frame *::after {
    animation: none !important;
  }
}
`

export interface SpectrumTickFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A full band of colour that ticks round like a clock hand, around whatever you wrap. */
export function SpectrumTickFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: SpectrumTickFrameProps) {
  return (
    <div
      className="cool-spectrum-tick-frame"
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
      <style href="cool-spectrum-tick-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
