'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gallery-pulse-skeleton {
  position: relative;
  width: 240px;
  height: 156px;
}
.cool-gallery-pulse-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-gallery-pulse-skeleton i {
  animation: cool-gallery-pulse-skeleton-go var(--time) ease-in-out infinite;
}
@keyframes cool-gallery-pulse-skeleton-go {
  50% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-gallery-pulse-skeleton,
  .cool-gallery-pulse-skeleton *,
  .cool-gallery-pulse-skeleton::before,
  .cool-gallery-pulse-skeleton::after,
  .cool-gallery-pulse-skeleton *::before,
  .cool-gallery-pulse-skeleton *::after {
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

export interface GalleryPulseSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Everything breathes together over a gallery that is still loading. */
export function GalleryPulseSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: GalleryPulseSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-gallery-pulse-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-gallery-pulse-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
