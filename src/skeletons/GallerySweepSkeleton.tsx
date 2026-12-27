'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gallery-sweep-skeleton {
  position: relative;
  width: 240px;
  height: 156px;
}
.cool-gallery-sweep-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-gallery-sweep-skeleton i {
  background: linear-gradient(100deg, var(--color) 40%, var(--light) 50%, var(--color) 60%)
    calc(var(--x) * -1) 0 / 720px 100%;
  animation: cool-gallery-sweep-skeleton-go var(--time) linear infinite;
}
@keyframes cool-gallery-sweep-skeleton-go {
  from {
    background-position-x: calc(-480px - var(--x));
  }
  to {
    background-position-x: calc(240px - var(--x));
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-gallery-sweep-skeleton,
  .cool-gallery-sweep-skeleton *,
  .cool-gallery-sweep-skeleton::before,
  .cool-gallery-sweep-skeleton::after,
  .cool-gallery-sweep-skeleton *::before,
  .cool-gallery-sweep-skeleton *::after {
    animation: none !important;
  }
}
`

/** Left, top, width, height and corner radius of each block, in px. */
const blocks = [
  [0, 0, 76, 74, 10],
  [82, 0, 76, 74, 10],
  [164, 0, 76, 74, 10],
  [0, 80, 76, 74, 10],
  [82, 80, 76, 74, 10],
  [164, 80, 76, 74, 10],
]

export interface GallerySweepSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Light sweeps across over a gallery that is still loading. */
export function GallerySweepSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: GallerySweepSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-gallery-sweep-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-gallery-sweep-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
