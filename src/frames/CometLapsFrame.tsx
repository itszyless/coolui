'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-comet-laps-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-comet-laps-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-comet-laps-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: conic-gradient(
    from var(--cool-comet-laps-frame-angle),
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
.cool-comet-laps-frame[data-active]::after {
  opacity: 1;
  animation: cool-comet-laps-frame-turn var(--time) linear infinite;
}
@keyframes cool-comet-laps-frame-turn {
  to {
    --cool-comet-laps-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-comet-laps-frame,
  .cool-comet-laps-frame *,
  .cool-comet-laps-frame::before,
  .cool-comet-laps-frame::after,
  .cool-comet-laps-frame *::before,
  .cool-comet-laps-frame *::after {
    animation: none !important;
  }
}
`

export interface CometLapsFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A comet with a long tail that runs steady laps, around whatever you wrap. */
export function CometLapsFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: CometLapsFrameProps) {
  return (
    <div
      className="cool-comet-laps-frame"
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
      <style href="cool-comet-laps-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
