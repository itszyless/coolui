'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-profile-cascade-skeleton {
  position: relative;
  width: 240px;
  height: 130px;
}
.cool-profile-cascade-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-profile-cascade-skeleton i {
  animation: cool-profile-cascade-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes cool-profile-cascade-skeleton-go {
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
  .cool-profile-cascade-skeleton,
  .cool-profile-cascade-skeleton *,
  .cool-profile-cascade-skeleton::before,
  .cool-profile-cascade-skeleton::after,
  .cool-profile-cascade-skeleton *::before,
  .cool-profile-cascade-skeleton *::after {
    animation: none !important;
  }
}
`

/** Left, top, width, height and corner radius of each block, in px. */
const blocks = [
  [0, 0, 56, 56, 28],
  [70, 10, 110, 13, 6],
  [70, 33, 70, 10, 5],
  [0, 76, 240, 10, 5],
  [0, 96, 210, 10, 5],
  [0, 116, 150, 10, 5],
]

export interface ProfileCascadeSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks brighten one after another over a profile that is still loading. */
export function ProfileCascadeSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ProfileCascadeSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-profile-cascade-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-profile-cascade-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
