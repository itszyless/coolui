'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-profile-float-skeleton {
  position: relative;
  width: 240px;
  height: 130px;
}
.cool-profile-float-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-profile-float-skeleton i {
  animation: cool-profile-float-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * -160ms);
}
@keyframes cool-profile-float-skeleton-go {
  50% {
    translate: 0 -5px;
    background: var(--light);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-profile-float-skeleton,
  .cool-profile-float-skeleton *,
  .cool-profile-float-skeleton::before,
  .cool-profile-float-skeleton::after,
  .cool-profile-float-skeleton *::before,
  .cool-profile-float-skeleton *::after {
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

export interface ProfileFloatSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks bob on slow water over a profile that is still loading. */
export function ProfileFloatSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ProfileFloatSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-profile-float-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-profile-float-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
