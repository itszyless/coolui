'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-form-float-skeleton {
  position: relative;
  width: 240px;
  height: 160px;
}
.cool-form-float-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-form-float-skeleton i {
  animation: cool-form-float-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * -160ms);
}
@keyframes cool-form-float-skeleton-go {
  50% {
    translate: 0 -5px;
    background: var(--light);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-form-float-skeleton,
  .cool-form-float-skeleton *,
  .cool-form-float-skeleton::before,
  .cool-form-float-skeleton::after,
  .cool-form-float-skeleton *::before,
  .cool-form-float-skeleton *::after {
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

export interface FormFloatSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks bob on slow water over a form that is still loading. */
export function FormFloatSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: FormFloatSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-form-float-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-form-float-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
