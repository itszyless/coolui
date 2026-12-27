'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-dashed-rush-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-dashed-rush-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-dashed-rush-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-dashed-rush-frame-angle),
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
.cool-dashed-rush-frame[data-active]::after {
  opacity: 1;
  animation: cool-dashed-rush-frame-turn var(--time) cubic-bezier(0.85, 0, 0.15, 1) infinite;
}
@keyframes cool-dashed-rush-frame-turn {
  to {
    --cool-dashed-rush-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-dashed-rush-frame,
  .cool-dashed-rush-frame *,
  .cool-dashed-rush-frame::before,
  .cool-dashed-rush-frame::after,
  .cool-dashed-rush-frame *::before,
  .cool-dashed-rush-frame *::after {
    animation: none !important;
  }
}
`

export interface DashedRushFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A dashed line that rushes round, then rests, around whatever you wrap. */
export function DashedRushFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: DashedRushFrameProps) {
  return (
    <div
      className="cool-dashed-rush-frame"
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
      <style href="cool-dashed-rush-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
