'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-article-float-skeleton {
  position: relative;
  width: 240px;
  height: 170px;
}
.cool-article-float-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-article-float-skeleton i {
  animation: cool-article-float-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * -160ms);
}
@keyframes cool-article-float-skeleton-go {
  50% {
    translate: 0 -5px;
    background: var(--light);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-article-float-skeleton,
  .cool-article-float-skeleton *,
  .cool-article-float-skeleton::before,
  .cool-article-float-skeleton::after,
  .cool-article-float-skeleton *::before,
  .cool-article-float-skeleton *::after {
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

export interface ArticleFloatSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks bob on slow water over an article that is still loading. */
export function ArticleFloatSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ArticleFloatSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-article-float-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-article-float-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
