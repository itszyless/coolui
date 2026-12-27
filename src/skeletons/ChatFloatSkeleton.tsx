'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chat-float-skeleton {
  position: relative;
  width: 240px;
  height: 150px;
}
.cool-chat-float-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chat-float-skeleton i {
  animation: cool-chat-float-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * -160ms);
}
@keyframes cool-chat-float-skeleton-go {
  50% {
    translate: 0 -5px;
    background: var(--light);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chat-float-skeleton,
  .cool-chat-float-skeleton *,
  .cool-chat-float-skeleton::before,
  .cool-chat-float-skeleton::after,
  .cool-chat-float-skeleton *::before,
  .cool-chat-float-skeleton *::after {
    animation: none !important;
  }
}
`

/** Left, top, width, height and corner radius of each block, in px. */
const blocks = [
  [0, 0, 150, 34, 14],
  [80, 44, 160, 48, 14],
  [0, 102, 110, 34, 14],
]

export interface ChatFloatSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks bob on slow water over a chat that is still loading. */
export function ChatFloatSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChatFloatSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chat-float-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chat-float-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
