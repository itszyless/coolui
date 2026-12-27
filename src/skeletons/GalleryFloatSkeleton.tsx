'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gallery-float-skeleton {
  position: relative;
  width: 240px;
  height: 156px;
}
.cool-gallery-float-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-gallery-float-skeleton i {
  animation: cool-gallery-float-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * -160ms);
}
@keyframes cool-gallery-float-skeleton-go {
  50% {
    translate: 0 -5px;
    background: var(--light);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-gallery-float-skeleton,
  .cool-gallery-float-skeleton *,
  .cool-gallery-float-skeleton::before,
  .cool-gallery-float-skeleton::after,
  .cool-gallery-float-skeleton *::before,
  .cool-gallery-float-skeleton *::after {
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

export interface GalleryFloatSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks bob on slow water over a gallery that is still loading. */
export function GalleryFloatSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: GalleryFloatSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-gallery-float-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-gallery-float-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
