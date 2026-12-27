'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-spin-by-word {
  position: relative;
  display: inline-block;
}
.cool-living-spin-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-spin-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-spin-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-spin-by-word-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-spin-by-word-loop {
  0%,
  55% {
    transform: perspective(5em) rotateY(0);
  }
  95%,
  100% {
    transform: perspective(5em) rotateY(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-spin-by-word,
  .cool-living-spin-by-word *,
  .cool-living-spin-by-word::before,
  .cool-living-spin-by-word::after,
  .cool-living-spin-by-word *::before,
  .cool-living-spin-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface LivingSpinByWordProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters take turns spinning, one word at a time, for as long as it is on screen. Screen readers get the plain text. */
export function LivingSpinByWord({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingSpinByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-living-spin-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-spin-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-living-spin-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-spin-by-word-word">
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
