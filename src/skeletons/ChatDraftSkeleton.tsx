'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chat-draft-skeleton {
  position: relative;
  width: 240px;
  height: 150px;
}
.cool-chat-draft-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chat-draft-skeleton i {
  transform-origin: 0 50%;
  animation: cool-chat-draft-skeleton-go calc(var(--time) * 1.6) cubic-bezier(0.6, 0, 0.2, 1) infinite;
  animation-delay: calc(var(--i) * 70ms);
}
@keyframes cool-chat-draft-skeleton-go {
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
  .cool-chat-draft-skeleton,
  .cool-chat-draft-skeleton *,
  .cool-chat-draft-skeleton::before,
  .cool-chat-draft-skeleton::after,
  .cool-chat-draft-skeleton *::before,
  .cool-chat-draft-skeleton *::after {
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

export interface ChatDraftSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks are drawn in, then redrawn over a chat that is still loading. */
export function ChatDraftSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChatDraftSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chat-draft-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chat-draft-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
