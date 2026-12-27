'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-form-draft-skeleton {
  position: relative;
  width: 240px;
  height: 160px;
}
.cool-form-draft-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-form-draft-skeleton i {
  transform-origin: 0 50%;
  animation: cool-form-draft-skeleton-go calc(var(--time) * 1.6) cubic-bezier(0.6, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 70ms);
}
@keyframes cool-form-draft-skeleton-go {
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
  .cool-form-draft-skeleton,
  .cool-form-draft-skeleton *,
  .cool-form-draft-skeleton::before,
  .cool-form-draft-skeleton::after,
  .cool-form-draft-skeleton *::before,
  .cool-form-draft-skeleton *::after {
    animation: none !important;
  }
}
`

/** Left, top, width, height and corner radius of each block, in px. */
const blocks = [
  [0, 0, 70, 9, 4],
  [0, 17, 240, 34, 9],
  [0, 64, 90, 9, 4],
  [0, 81, 240, 34, 9],
  [0, 128, 104, 32, 10],
]

export interface FormDraftSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks are drawn in, then redrawn over a form that is still loading. */
export function FormDraftSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: FormDraftSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-form-draft-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-form-draft-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
