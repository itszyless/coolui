'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-list-sweep-skeleton {
  position: relative;
  width: 240px;
  height: 152px;
}
.cool-list-sweep-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-list-sweep-skeleton i {
  background: linear-gradient(100deg, var(--color) 40%, var(--light) 50%, var(--color) 60%)
    calc(var(--x) * -1) 0 / 720px 100%;
  animation: cool-list-sweep-skeleton-go var(--time) linear infinite;
}
@keyframes cool-list-sweep-skeleton-go {
  from {
    background-position-x: calc(-480px - var(--x));
  }
  to {
    background-position-x: calc(240px - var(--x));
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-list-sweep-skeleton,
  .cool-list-sweep-skeleton *,
  .cool-list-sweep-skeleton::before,
  .cool-list-sweep-skeleton::after,
  .cool-list-sweep-skeleton *::before,
  .cool-list-sweep-skeleton *::after {
    animation: none !important;
  }
}
`

/** Left, top, width, height and corner radius of each block, in px. */
const blocks = [
  [0, 0, 30, 30, 9],
  [42, 4, 130, 10, 5],
  [42, 19, 80, 8, 4],
  [0, 40, 30, 30, 9],
  [42, 44, 100, 10, 5],
  [42, 59, 100, 8, 4],
  [0, 80, 30, 30, 9],
  [42, 84, 130, 10, 5],
  [42, 99, 120, 8, 4],
  [0, 120, 30, 30, 9],
  [42, 124, 100, 10, 5],
  [42, 139, 80, 8, 4],
]

export interface ListSweepSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Light sweeps across over a list that is still loading. */
export function ListSweepSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ListSweepSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-list-sweep-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-list-sweep-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
