'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-form-pulse-skeleton {
  position: relative;
  width: 240px;
  height: 160px;
}
.cool-form-pulse-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-form-pulse-skeleton i {
  animation: cool-form-pulse-skeleton-go var(--time) ease-in-out infinite;
}
@keyframes cool-form-pulse-skeleton-go {
  50% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-form-pulse-skeleton,
  .cool-form-pulse-skeleton *,
  .cool-form-pulse-skeleton::before,
  .cool-form-pulse-skeleton::after,
  .cool-form-pulse-skeleton *::before,
  .cool-form-pulse-skeleton *::after {
    animation: none !important;
  }
}
`

/** Left, top, width, height and corner radius of each block, in px. */
const blocks = [
  [0, 0, 70, 9, 4],
  [0, 17, 240, 34, 9],
  [0, 64, 90, 9, 4],
  [0, 81, 240, 34, 9],
  [0, 128, 104, 32, 10],
]

export interface FormPulseSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Everything breathes together over a form that is still loading. */
export function FormPulseSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: FormPulseSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-form-pulse-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-form-pulse-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
