'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-spectrum-laps-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-spectrum-laps-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-spectrum-laps-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-spectrum-laps-frame-angle),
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
.cool-spectrum-laps-frame[data-active]::after {
  opacity: 1;
  animation: cool-spectrum-laps-frame-turn var(--time) linear infinite;
}
@keyframes cool-spectrum-laps-frame-turn {
  to {
    --cool-spectrum-laps-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-spectrum-laps-frame,
  .cool-spectrum-laps-frame *,
  .cool-spectrum-laps-frame::before,
  .cool-spectrum-laps-frame::after,
  .cool-spectrum-laps-frame *::before,
  .cool-spectrum-laps-frame *::after {
    animation: none !important;
  }
}
`

export interface SpectrumLapsFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A full band of colour that runs steady laps, around whatever you wrap. */
export function SpectrumLapsFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: SpectrumLapsFrameProps) {
  return (
    <div
      className="cool-spectrum-laps-frame"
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
      <style href="cool-spectrum-laps-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
