'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-chat-cascade-skeleton {
  position: relative;
  width: 240px;
  height: 150px;
}
.cool-chat-cascade-skeleton i {
  position: absolute;
  left: var(--x);
  background: var(--color);
}
.cool-chat-cascade-skeleton i {
  animation: cool-chat-cascade-skeleton-go var(--time) ease-in-out infinite;
  animation-delay: calc(var(--i) * 90ms);
}
@keyframes cool-chat-cascade-skeleton-go {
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
  .cool-chat-cascade-skeleton,
  .cool-chat-cascade-skeleton *,
  .cool-chat-cascade-skeleton::before,
  .cool-chat-cascade-skeleton::after,
  .cool-chat-cascade-skeleton *::before,
  .cool-chat-cascade-skeleton *::after {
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

export interface ChatCascadeSkeletonProps {
  label?: string
  color?: string
  /** The brightest it gets. */
  light?: string
  duration?: number
}

/** Blocks brighten one after another over a chat that is still loading. */
export function ChatCascadeSkeleton({
  label = 'Loading',
  color = '#27272a',
  light = '#52525b',
  duration = 1.8,
}: ChatCascadeSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="cool-chat-cascade-skeleton"
      style={{ '--color': color, '--light': light, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-chat-cascade-skeleton" precedence="medium">
        {css}
      </style>
      {blocks.map(([x, top, width, height, borderRadius], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--i': i, top, width, height, borderRadius } as CSSProperties} />
      ))}
    </div>
  )
}
