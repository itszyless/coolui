'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-dashed-laps-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-dashed-laps-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-dashed-laps-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-dashed-laps-frame-angle),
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
.cool-dashed-laps-frame[data-active]::after {
  opacity: 1;
  animation: cool-dashed-laps-frame-turn var(--time) linear infinite;
}
@keyframes cool-dashed-laps-frame-turn {
  to {
    --cool-dashed-laps-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-dashed-laps-frame,
  .cool-dashed-laps-frame *,
  .cool-dashed-laps-frame::before,
  .cool-dashed-laps-frame::after,
  .cool-dashed-laps-frame *::before,
  .cool-dashed-laps-frame *::after {
    animation: none !important;
  }
}
`

export interface DashedLapsFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A dashed line that runs steady laps, around whatever you wrap. */
export function DashedLapsFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: DashedLapsFrameProps) {
  return (
    <div
      className="cool-dashed-laps-frame"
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
      <style href="cool-dashed-laps-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
