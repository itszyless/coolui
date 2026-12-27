'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-article-cascade-skeleton {
  position: relative;
  width: 240px;
  height: 170px;
}
.cool-article-cascade-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-article-cascade-skeleton i {
  animation: cool-article-cascade-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes cool-article-cascade-skeleton-go {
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
  .cool-article-cascade-skeleton,
  .cool-article-cascade-skeleton *,
  .cool-article-cascade-skeleton::before,
  .cool-article-cascade-skeleton::after,
  .cool-article-cascade-skeleton *::before,
  .cool-article-cascade-skeleton *::after {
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

export interface ArticleCascadeSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks brighten one after another over an article that is still loading. */
export function ArticleCascadeSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ArticleCascadeSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-article-cascade-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-article-cascade-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
