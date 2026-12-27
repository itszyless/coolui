'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-twisting-across {
  position: relative;
  overflow: hidden;
}
.cool-twisting-across-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-twisting-across-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-twisting-across[data-open] .cool-twisting-across-cover i {
  rotate: 160deg;
  scale: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-twisting-across,
  .cool-twisting-across *,
  .cool-twisting-across::before,
  .cool-twisting-across::after,
  .cool-twisting-across *::before,
  .cool-twisting-across *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

const COLS = 8
const ROWS = 5
const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS
  return { wait: x / (COLS - 1) }
})

export interface TwistingAcrossProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles twist away from left to right, showing what is underneath. Set `open` to false to cover it again. */
export function TwistingAcross({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: TwistingAcrossProps) {
  return (
    <div
      className="cool-twisting-across"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-twisting-across" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-twisting-across-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
