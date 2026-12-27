'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-table-draft-skeleton {
  position: relative;
  width: 240px;
  height: 150px;
}
.cool-table-draft-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-table-draft-skeleton i {
  transform-origin: 0 50%;
  animation: cool-table-draft-skeleton-go calc(var(--time) * 1.6) cubic-bezier(0.6, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 70ms);
}
@keyframes cool-table-draft-skeleton-go {
  0% {
    scale: 0 1;
  }
  30%,
  75% {
    scale: 1 1;
    opacity: 1;
  }
  95%,
  100% {
    scale: 1 1;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-table-draft-skeleton,
  .cool-table-draft-skeleton *,
  .cool-table-draft-skeleton::before,
  .cool-table-draft-skeleton::after,
  .cool-table-draft-skeleton *::before,
  .cool-table-draft-skeleton *::after {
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

export interface TableDraftSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks are drawn in, then redrawn over a table that is still loading. */
export function TableDraftSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: TableDraftSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-table-draft-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-table-draft-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
