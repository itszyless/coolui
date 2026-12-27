'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-form-sweep-skeleton {
  position: relative;
  width: 240px;
  height: 160px;
}
.cool-form-sweep-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-form-sweep-skeleton i {
  background: linear-gradient(100deg, var(--color) 40%, var(--light) 50%, var(--color) 60%)
    calc(var(--x) * -1) 0 / 720px 100%;
  animation: cool-form-sweep-skeleton-go var(--time) linear infinite;
}
@keyframes cool-form-sweep-skeleton-go {
  from {
    background-position-x: calc(-480px - var(--x));
  }
  to {
    background-position-x: calc(240px - var(--x));
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-form-sweep-skeleton,
  .cool-form-sweep-skeleton *,
  .cool-form-sweep-skeleton::before,
  .cool-form-sweep-skeleton::after,
  .cool-form-sweep-skeleton *::before,
  .cool-form-sweep-skeleton *::after {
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

export interface FormSweepSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Light sweeps across over a form that is still loading. */
export function FormSweepSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: FormSweepSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-form-sweep-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-form-sweep-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
