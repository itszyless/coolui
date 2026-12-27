'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-swing-by-word {
  position: relative;
  display: inline-block;
}
.cool-living-swing-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-swing-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-swing-by-word-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 0;
  animation: cool-living-swing-by-word-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-swing-by-word-loop {
  0%,
  100% {
    rotate: 9deg;
  }
  50% {
    rotate: -9deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-swing-by-word,
  .cool-living-swing-by-word *,
  .cool-living-swing-by-word::before,
  .cool-living-swing-by-word::after,
  .cool-living-swing-by-word *::before,
  .cool-living-swing-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface LivingSwingByWordProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters hang and swing, one word at a time, for as long as it is on screen. Screen readers get the plain text. */
export function LivingSwingByWord({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingSwingByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-living-swing-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-swing-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-living-swing-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-swing-by-word-word">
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
