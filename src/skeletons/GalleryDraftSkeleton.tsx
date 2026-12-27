'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-gallery-draft-skeleton {
  position: relative;
  width: 240px;
  height: 156px;
}
.cool-gallery-draft-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-gallery-draft-skeleton i {
  transform-origin: 0 50%;
  animation: cool-gallery-draft-skeleton-go calc(var(--time) * 1.6) cubic-bezier(0.6, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 70ms);
}
@keyframes cool-gallery-draft-skeleton-go {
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
  .cool-gallery-draft-skeleton,
  .cool-gallery-draft-skeleton *,
  .cool-gallery-draft-skeleton::before,
  .cool-gallery-draft-skeleton::after,
  .cool-gallery-draft-skeleton *::before,
  .cool-gallery-draft-skeleton *::after {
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

export interface GalleryDraftSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks are drawn in, then redrawn over a gallery that is still loading. */
export function GalleryDraftSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: GalleryDraftSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-gallery-draft-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-gallery-draft-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
