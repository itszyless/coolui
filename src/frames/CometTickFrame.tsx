'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-comet-tick-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-comet-tick-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-comet-tick-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-comet-tick-frame-angle),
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
.cool-comet-tick-frame[data-active]::after {
  opacity: 1;
  animation: cool-comet-tick-frame-turn calc(var(--time) * 2) steps(24) infinite;
}
@keyframes cool-comet-tick-frame-turn {
  to {
    --cool-comet-tick-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-comet-tick-frame,
  .cool-comet-tick-frame *,
  .cool-comet-tick-frame::before,
  .cool-comet-tick-frame::after,
  .cool-comet-tick-frame *::before,
  .cool-comet-tick-frame *::after {
    animation: none !important;
  }
}
`

export interface CometTickFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A comet with a long tail that ticks round like a clock hand, around whatever you wrap. */
export function CometTickFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: CometTickFrameProps) {
  return (
    <div
      className="cool-comet-tick-frame"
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
      <style href="cool-comet-tick-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
