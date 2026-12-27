'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-profile-pulse-skeleton {
  position: relative;
  width: 240px;
  height: 130px;
}
.cool-profile-pulse-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-profile-pulse-skeleton i {
  animation: cool-profile-pulse-skeleton-go var(--time) ease-in-out infinite;
}
@keyframes cool-profile-pulse-skeleton-go {
  50% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-profile-pulse-skeleton,
  .cool-profile-pulse-skeleton *,
  .cool-profile-pulse-skeleton::before,
  .cool-profile-pulse-skeleton::after,
  .cool-profile-pulse-skeleton *::before,
  .cool-profile-pulse-skeleton *::after {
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

export interface ProfilePulseSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Everything breathes together over a profile that is still loading. */
export function ProfilePulseSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ProfilePulseSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-profile-pulse-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-profile-pulse-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
