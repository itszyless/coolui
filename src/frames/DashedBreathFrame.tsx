'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
@property --cool-dashed-breath-frame-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.cool-dashed-breath-frame {
  position: relative;
  border-radius: var(--radius);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-dashed-breath-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  padding: var(--width);
  border-radius: inherit;
  background: repeating-conic-gradient(
    from var(--cool-dashed-breath-frame-angle),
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
.cool-dashed-breath-frame[data-active]::after {
  opacity: 1;
  animation:
    cool-dashed-breath-frame-turn calc(var(--time) * 3) linear infinite,
    cool-dashed-breath-frame-breathe var(--time) ease-in-out infinite;
}
@keyframes cool-dashed-breath-frame-turn {
  to {
    --cool-dashed-breath-frame-angle: 360deg;
  }
}
@keyframes cool-dashed-breath-frame-breathe {
  50% {
    opacity: 0.15;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-dashed-breath-frame,
  .cool-dashed-breath-frame *,
  .cool-dashed-breath-frame::before,
  .cool-dashed-breath-frame::after,
  .cool-dashed-breath-frame *::before,
  .cool-dashed-breath-frame *::after {
    animation: none !important;
  }
}
`

export interface DashedBreathFrameProps {
  children: ReactNode
  active?: boolean
  color?: string
  /** Seconds per lap. */
  duration?: number
  radius?: number
  /** Thickness of the line in px. */
  width?: number
}

/** A dashed line that turns while it breathes, around whatever you wrap. */
export function DashedBreathFrame({
  children,
  active = true,
  color = '#a5b4fc',
  duration = 3,
  radius = 18,
  width = 1.5,
}: DashedBreathFrameProps) {
  return (
    <div
      className="cool-dashed-breath-frame"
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
      <style href="cool-dashed-breath-frame" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  )
}
