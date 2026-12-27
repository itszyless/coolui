'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-neon-by-word {
  position: relative;
  display: inline-block;
}
.cool-living-neon-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-neon-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-neon-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-neon-by-word-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-neon-by-word-loop {
  0%,
  40%,
  100% {
    opacity: 1;
    text-shadow: 0 0 0.5em currentColor;
  }
  44%,
  50% {
    opacity: 0.35;
    text-shadow: none;
  }
  47% {
    opacity: 0.9;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-neon-by-word,
  .cool-living-neon-by-word *,
  .cool-living-neon-by-word::before,
  .cool-living-neon-by-word::after,
  .cool-living-neon-by-word *::before,
  .cool-living-neon-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface LivingNeonByWordProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters buzz like a neon sign, one word at a time, for as long as it is on screen. Screen readers get the plain text. */
export function LivingNeonByWord({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingNeonByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-living-neon-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-neon-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-living-neon-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-neon-by-word-word">
              {[...word].map((letter, j) => (
                <i
                  key={j}
                  style={{
                    animationDelay: `${rank(w) * stagger - duration}s`,
                    animationPlayState: running ? 'running' : 'paused',
                  }}
                >
                  {letter}
                </i>
              ))}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </span>
  )
}
