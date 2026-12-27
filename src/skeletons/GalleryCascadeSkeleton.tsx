'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gallery-cascade-skeleton {
  position: relative;
  width: 240px;
  height: 156px;
}
.cool-gallery-cascade-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-gallery-cascade-skeleton i {
  animation: cool-gallery-cascade-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes cool-gallery-cascade-skeleton-go {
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
  .cool-gallery-cascade-skeleton,
  .cool-gallery-cascade-skeleton *,
  .cool-gallery-cascade-skeleton::before,
  .cool-gallery-cascade-skeleton::after,
  .cool-gallery-cascade-skeleton *::before,
  .cool-gallery-cascade-skeleton *::after {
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

export interface GalleryCascadeSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks brighten one after another over a gallery that is still loading. */
export function GalleryCascadeSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: GalleryCascadeSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-gallery-cascade-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-gallery-cascade-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
