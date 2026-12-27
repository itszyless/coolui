'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-article-pulse-skeleton {
  position: relative;
  width: 240px;
  height: 170px;
}
.cool-article-pulse-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-article-pulse-skeleton i {
  animation: cool-article-pulse-skeleton-go var(--time) ease-in-out infinite;
}
@keyframes cool-article-pulse-skeleton-go {
  50% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-article-pulse-skeleton,
  .cool-article-pulse-skeleton *,
  .cool-article-pulse-skeleton::before,
  .cool-article-pulse-skeleton::after,
  .cool-article-pulse-skeleton *::before,
  .cool-article-pulse-skeleton *::after {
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

export interface ArticlePulseSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Everything breathes together over an article that is still loading. */
export function ArticlePulseSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ArticlePulseSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-article-pulse-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-article-pulse-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
