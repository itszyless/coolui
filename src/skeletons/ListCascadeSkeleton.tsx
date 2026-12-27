'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-list-cascade-skeleton {
  position: relative;
  width: 240px;
  height: 152px;
}
.cool-list-cascade-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-list-cascade-skeleton i {
  animation: cool-list-cascade-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes cool-list-cascade-skeleton-go {
  0%,
  60%,
  100% {
    background: var(--color);
  }
  25% {
    background: var(--light);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-list-cascade-skeleton,
  .cool-list-cascade-skeleton *,
  .cool-list-cascade-skeleton::before,
  .cool-list-cascade-skeleton::after,
  .cool-list-cascade-skeleton *::before,
  .cool-list-cascade-skeleton *::after {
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

export interface ListCascadeSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks brighten one after another over a list that is still loading. */
export function ListCascadeSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ListCascadeSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-list-cascade-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-list-cascade-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
