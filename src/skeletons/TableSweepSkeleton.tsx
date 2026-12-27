'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-table-sweep-skeleton {
  position: relative;
  width: 240px;
  height: 150px;
}
.cool-table-sweep-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-table-sweep-skeleton i {
  background: linear-gradient(100deg, var(--color) 40%, var(--light) 50%, var(--color) 60%)
    calc(var(--x) * -1) 0 / 720px 100%;
  animation: cool-table-sweep-skeleton-go var(--time) linear infinite;
}
@keyframes cool-table-sweep-skeleton-go {
  from {
    background-position-x: calc(-480px - var(--x));
  }
  to {
    background-position-x: calc(240px - var(--x));
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-table-sweep-skeleton,
  .cool-table-sweep-skeleton *,
  .cool-table-sweep-skeleton::before,
  .cool-table-sweep-skeleton::after,
  .cool-table-sweep-skeleton *::before,
  .cool-table-sweep-skeleton *::after {
    animation: none !important;
  }
}
`

/** Left, top, width, height and corner radius of each block, in px. */
const blocks = [
  [0, 0, 80, 12, 5],
  [100, 0, 60, 12, 5],
  [180, 0, 60, 12, 5],
  [0, 31, 80, 12, 5],
  [100, 31, 60, 12, 5],
  [180, 31, 60, 12, 5],
  [0, 62, 80, 12, 5],
  [100, 62, 60, 12, 5],
  [180, 62, 60, 12, 5],
  [0, 93, 80, 12, 5],
  [100, 93, 60, 12, 5],
  [180, 93, 60, 12, 5],
  [0, 124, 80, 12, 5],
  [100, 124, 60, 12, 5],
  [180, 124, 60, 12, 5],
]

export interface TableSweepSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Light sweeps across over a table that is still loading. */
export function TableSweepSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: TableSweepSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-table-sweep-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-table-sweep-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
