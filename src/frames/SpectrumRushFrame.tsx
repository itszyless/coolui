'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-spectrum-rush-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-spectrum-rush-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-spectrum-rush-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-spectrum-rush-frame-angle),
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
.cool-spectrum-rush-frame[data-active]::after {
  opacity: 1;
  animation: cool-spectrum-rush-frame-turn var(--time) cubic-bezier(0.85, 0, 0.15, 1) infinite;
}
@keyframes cool-spectrum-rush-frame-turn {
  to {
    --cool-spectrum-rush-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-spectrum-rush-frame,
  .cool-spectrum-rush-frame *,
  .cool-spectrum-rush-frame::before,
  .cool-spectrum-rush-frame::after,
  .cool-spectrum-rush-frame *::before,
  .cool-spectrum-rush-frame *::after {
    animation: none !important;
  }
}
`

export interface SpectrumRushFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A full band of colour that rushes round, then rests, around whatever you wrap. */
export function SpectrumRushFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: SpectrumRushFrameProps) {
  return (
    <div
      className="cool-spectrum-rush-frame"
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
      <style href="cool-spectrum-rush-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
