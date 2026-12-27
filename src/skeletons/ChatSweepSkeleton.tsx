'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chat-sweep-skeleton {
  position: relative;
  width: 240px;
  height: 150px;
}
.cool-chat-sweep-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chat-sweep-skeleton i {
  background: linear-gradient(100deg, var(--color) 40%, var(--light) 50%, var(--color) 60%)
    calc(var(--x) * -1) 0 / 720px 100%;
  animation: cool-chat-sweep-skeleton-go var(--time) linear infinite;
}
@keyframes cool-chat-sweep-skeleton-go {
  from {
    background-position-x: calc(-480px - var(--x));
  }
  to {
    background-position-x: calc(240px - var(--x));
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-chat-sweep-skeleton,
  .cool-chat-sweep-skeleton *,
  .cool-chat-sweep-skeleton::before,
  .cool-chat-sweep-skeleton::after,
  .cool-chat-sweep-skeleton *::before,
  .cool-chat-sweep-skeleton *::after {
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

export interface ChatSweepSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Light sweeps across over a chat that is still loading. */
export function ChatSweepSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChatSweepSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chat-sweep-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chat-sweep-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
