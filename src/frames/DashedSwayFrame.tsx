'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-dashed-sway-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-dashed-sway-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-dashed-sway-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-dashed-sway-frame-angle),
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
.cool-dashed-sway-frame[data-active]::after {
  opacity: 1;
  animation: cool-dashed-sway-frame-turn var(--time) ease-in-out infinite alternate;
}
@keyframes cool-dashed-sway-frame-turn {
  to {
    --cool-dashed-sway-frame-angle: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-dashed-sway-frame,
  .cool-dashed-sway-frame *,
  .cool-dashed-sway-frame::before,
  .cool-dashed-sway-frame::after,
  .cool-dashed-sway-frame *::before,
  .cool-dashed-sway-frame *::after {
    animation: none !important;
  }
}
`

export interface DashedSwayFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A dashed line that sways back and forth, around whatever you wrap. */
export function DashedSwayFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: DashedSwayFrameProps) {
  return (
    <div
      className="cool-dashed-sway-frame"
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
      <style href="cool-dashed-sway-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
