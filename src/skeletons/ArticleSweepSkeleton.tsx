'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-article-sweep-skeleton {
  position: relative;
  width: 240px;
  height: 170px;
}
.cool-article-sweep-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-article-sweep-skeleton i {
  background: linear-gradient(100deg, var(--color) 40%, var(--light) 50%, var(--color) 60%)
    calc(var(--x) * -1) 0 / 720px 100%;
  animation: cool-article-sweep-skeleton-go var(--time) linear infinite;
}
@keyframes cool-article-sweep-skeleton-go {
  from {
    background-position-x: calc(-480px - var(--x));
  }
  to {
    background-position-x: calc(240px - var(--x));
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-article-sweep-skeleton,
  .cool-article-sweep-skeleton *,
  .cool-article-sweep-skeleton::before,
  .cool-article-sweep-skeleton::after,
  .cool-article-sweep-skeleton *::before,
  .cool-article-sweep-skeleton *::after {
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

export interface ArticleSweepSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Light sweeps across over an article that is still loading. */
export function ArticleSweepSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ArticleSweepSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-article-sweep-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-article-sweep-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
