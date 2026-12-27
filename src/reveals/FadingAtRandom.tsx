'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-fading-at-random {
  position: relative;
  overflow: hidden;
}
.cool-fading-at-random-cover {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-template-rows: repeat(5, 1fr);
  pointer-events: none;
}
.cool-fading-at-random-cover i {
  margin: -0.5px;
  background: var(--color);
  transition: all 0.5s cubic-bezier(0.5, 0, 0.2, 1);
}
.cool-fading-at-random[data-open] .cool-fading-at-random-cover i {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-fading-at-random,
  .cool-fading-at-random *,
  .cool-fading-at-random::before,
  .cool-fading-at-random::after,
  .cool-fading-at-random *::before,
  .cool-fading-at-random *::after {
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
  const y = Math.floor(i / COLS)
  return { wait: ((x * 7 + y * 13 + ((x * y) % 5) * 3) % 17) / 16 }
})

export interface FadingAtRandomProps {
  children: ReactNode
  open: boolean
  /** The cover. */
  color?: string
  /** Seconds from the first tile to the last. */
  duration?: number
  radius?: number
}

/** Tiles fade away in no order, showing what is underneath. Set `open` to false to cover it again. */
export function FadingAtRandom({
  children,
  open,
  color = '#1c1c20',
  duration = 1.1,
  radius = 16,
}: FadingAtRandomProps) {
  return (
    <div
      className="cool-fading-at-random"
      data-open={open || undefined}
      style={{ borderRadius: radius, '--color': color } as CSSProperties}
    >
      <style href="cool-fading-at-random" precedence="medium">
        {css}
      </style>
      {children}
      <span className="cool-fading-at-random-cover" aria-hidden="true">
        {tiles.map(({ wait }, i) => (
          <i key={i} style={{ transitionDelay: `${wait * Math.max(0, duration - 0.5)}s` }} />
        ))}
      </span>
    </div>
  )
}
