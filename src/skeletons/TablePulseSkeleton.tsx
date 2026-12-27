'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-table-pulse-skeleton {
  position: relative;
  width: 240px;
  height: 150px;
}
.cool-table-pulse-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-table-pulse-skeleton i {
  animation: cool-table-pulse-skeleton-go var(--time) ease-in-out infinite;
}
@keyframes cool-table-pulse-skeleton-go {
  50% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-table-pulse-skeleton,
  .cool-table-pulse-skeleton *,
  .cool-table-pulse-skeleton::before,
  .cool-table-pulse-skeleton::after,
  .cool-table-pulse-skeleton *::before,
  .cool-table-pulse-skeleton *::after {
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

export interface TablePulseSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Everything breathes together over a table that is still loading. */
export function TablePulseSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: TablePulseSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-table-pulse-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-table-pulse-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
