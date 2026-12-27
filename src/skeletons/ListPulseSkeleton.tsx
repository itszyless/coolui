'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-list-pulse-skeleton {
  position: relative;
  width: 240px;
  height: 152px;
}
.cool-list-pulse-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-list-pulse-skeleton i {
  animation: cool-list-pulse-skeleton-go var(--time) ease-in-out infinite;
}
@keyframes cool-list-pulse-skeleton-go {
  50% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-list-pulse-skeleton,
  .cool-list-pulse-skeleton *,
  .cool-list-pulse-skeleton::before,
  .cool-list-pulse-skeleton::after,
  .cool-list-pulse-skeleton *::before,
  .cool-list-pulse-skeleton *::after {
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

export interface ListPulseSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Everything breathes together over a list that is still loading. */
export function ListPulseSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ListPulseSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-list-pulse-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-list-pulse-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
