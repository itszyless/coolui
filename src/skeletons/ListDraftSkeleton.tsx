'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-list-draft-skeleton {
  position: relative;
  width: 240px;
  height: 152px;
}
.cool-list-draft-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-list-draft-skeleton i {
  transform-origin: 0 50%;
  animation: cool-list-draft-skeleton-go calc(var(--time) * 1.6) cubic-bezier(0.6, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 70ms);
}
@keyframes cool-list-draft-skeleton-go {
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
  .cool-list-draft-skeleton,
  .cool-list-draft-skeleton *,
  .cool-list-draft-skeleton::before,
  .cool-list-draft-skeleton::after,
  .cool-list-draft-skeleton *::before,
  .cool-list-draft-skeleton *::after {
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

export interface ListDraftSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks are drawn in, then redrawn over a list that is still loading. */
export function ListDraftSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ListDraftSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-list-draft-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-list-draft-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
