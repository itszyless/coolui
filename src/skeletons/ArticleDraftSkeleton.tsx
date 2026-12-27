'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-article-draft-skeleton {
  position: relative;
  width: 240px;
  height: 170px;
}
.cool-article-draft-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-article-draft-skeleton i {
  transform-origin: 0 50%;
  animation: cool-article-draft-skeleton-go calc(var(--time) * 1.6) cubic-bezier(0.6, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 70ms);
}
@keyframes cool-article-draft-skeleton-go {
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
  .cool-article-draft-skeleton,
  .cool-article-draft-skeleton *,
  .cool-article-draft-skeleton::before,
  .cool-article-draft-skeleton::after,
  .cool-article-draft-skeleton *::before,
  .cool-article-draft-skeleton *::after {
    animation: none !important;
  }
}
`

/** Left, top, width, height and corner radius of each block, in px. */
const blocks = [
  [0, 0, 240, 74, 12],
  [0, 88, 180, 15, 7],
  [0, 114, 240, 10, 5],
  [0, 134, 225, 10, 5],
  [0, 154, 140, 10, 5],
]

export interface ArticleDraftSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks are drawn in, then redrawn over an article that is still loading. */
export function ArticleDraftSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ArticleDraftSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-article-draft-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-article-draft-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
