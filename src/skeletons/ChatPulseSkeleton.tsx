'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chat-pulse-skeleton {
  position: relative;
  width: 240px;
  height: 150px;
}
.cool-chat-pulse-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chat-pulse-skeleton i {
  animation: cool-chat-pulse-skeleton-go var(--time) ease-in-out infinite;
}
@keyframes cool-chat-pulse-skeleton-go {
  50% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chat-pulse-skeleton,
  .cool-chat-pulse-skeleton *,
  .cool-chat-pulse-skeleton::before,
  .cool-chat-pulse-skeleton::after,
  .cool-chat-pulse-skeleton *::before,
  .cool-chat-pulse-skeleton *::after {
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

export interface ChatPulseSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Everything breathes together over a chat that is still loading. */
export function ChatPulseSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChatPulseSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chat-pulse-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chat-pulse-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
