'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-profile-draft-skeleton {
  position: relative;
  width: 240px;
  height: 130px;
}
.cool-profile-draft-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-profile-draft-skeleton i {
  transform-origin: 0 50%;
  animation: cool-profile-draft-skeleton-go calc(var(--time) * 1.6) cubic-bezier(0.6, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 70ms);
}
@keyframes cool-profile-draft-skeleton-go {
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
  .cool-profile-draft-skeleton,
  .cool-profile-draft-skeleton *,
  .cool-profile-draft-skeleton::before,
  .cool-profile-draft-skeleton::after,
  .cool-profile-draft-skeleton *::before,
  .cool-profile-draft-skeleton *::after {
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

export interface ProfileDraftSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks are drawn in, then redrawn over a profile that is still loading. */
export function ProfileDraftSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ProfileDraftSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-profile-draft-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-profile-draft-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
