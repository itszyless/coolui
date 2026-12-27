'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-form-cascade-skeleton {
  position: relative;
  width: 240px;
  height: 160px;
}
.cool-form-cascade-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-form-cascade-skeleton i {
  animation: cool-form-cascade-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes cool-form-cascade-skeleton-go {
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
  .cool-form-cascade-skeleton,
  .cool-form-cascade-skeleton *,
  .cool-form-cascade-skeleton::before,
  .cool-form-cascade-skeleton::after,
  .cool-form-cascade-skeleton *::before,
  .cool-form-cascade-skeleton *::after {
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

export interface FormCascadeSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks brighten one after another over a form that is still loading. */
export function FormCascadeSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: FormCascadeSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-form-cascade-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-form-cascade-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
