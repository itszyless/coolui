'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-table-float-skeleton {
  position: relative;
  width: 240px;
  height: 150px;
}
.cool-table-float-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-table-float-skeleton i {
  animation: cool-table-float-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * -160ms);
}
@keyframes cool-table-float-skeleton-go {
  50% {
    translate: 0 -5px;
    background: var(--light);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-table-float-skeleton,
  .cool-table-float-skeleton *,
  .cool-table-float-skeleton::before,
  .cool-table-float-skeleton::after,
  .cool-table-float-skeleton *::before,
  .cool-table-float-skeleton *::after {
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

export interface TableFloatSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks bob on slow water over a table that is still loading. */
export function TableFloatSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: TableFloatSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-table-float-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-table-float-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
