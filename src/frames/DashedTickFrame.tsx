'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-dashed-tick-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-dashed-tick-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-dashed-tick-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-dashed-tick-frame-angle),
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
.cool-dashed-tick-frame[data-active]::after {
  opacity: 1;
  animation: cool-dashed-tick-frame-turn calc(var(--time) * 2) steps(24) infinite;
}
@keyframes cool-dashed-tick-frame-turn {
  to {
    --cool-dashed-tick-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-dashed-tick-frame,
  .cool-dashed-tick-frame *,
  .cool-dashed-tick-frame::before,
  .cool-dashed-tick-frame::after,
  .cool-dashed-tick-frame *::before,
  .cool-dashed-tick-frame *::after {
    animation: none !important;
  }
}
`

export interface DashedTickFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A dashed line that ticks round like a clock hand, around whatever you wrap. */
export function DashedTickFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: DashedTickFrameProps) {
  return (
    <div
      className="cool-dashed-tick-frame"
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
      <style href="cool-dashed-tick-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
