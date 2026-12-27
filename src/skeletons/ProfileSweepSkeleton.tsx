'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-profile-sweep-skeleton {
  position: relative;
  width: 240px;
  height: 130px;
}
.cool-profile-sweep-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-profile-sweep-skeleton i {
  background: linear-gradient(100deg, var(--color) 40%, var(--light) 50%, var(--color) 60%)
    calc(var(--x) * -1) 0 / 720px 100%;
  animation: cool-profile-sweep-skeleton-go var(--time) linear infinite;
}
@keyframes cool-profile-sweep-skeleton-go {
  from {
    background-position-x: calc(-480px - var(--x));
  }
  to {
    background-position-x: calc(240px - var(--x));
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-profile-sweep-skeleton,
  .cool-profile-sweep-skeleton *,
  .cool-profile-sweep-skeleton::before,
  .cool-profile-sweep-skeleton::after,
  .cool-profile-sweep-skeleton *::before,
  .cool-profile-sweep-skeleton *::after {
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

export interface ProfileSweepSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Light sweeps across over a profile that is still loading. */
export function ProfileSweepSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ProfileSweepSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-profile-sweep-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-profile-sweep-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
