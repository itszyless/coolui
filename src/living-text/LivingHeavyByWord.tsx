'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-heavy-by-word {
  position: relative;
  display: inline-block;
}
.cool-living-heavy-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-heavy-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-heavy-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-heavy-by-word-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-heavy-by-word-loop {
  0%,
  70%,
  100% {
    font-weight: 300;
  }
  30% {
    font-weight: 850;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-heavy-by-word,
  .cool-living-heavy-by-word *,
  .cool-living-heavy-by-word::before,
  .cool-living-heavy-by-word::after,
  .cool-living-heavy-by-word *::before,
  .cool-living-heavy-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface LivingHeavyByWordProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Weight rolls through the word, one word at a time, for as long as it is on screen. Screen readers get the plain text. */
export function LivingHeavyByWord({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingHeavyByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-living-heavy-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-heavy-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-living-heavy-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-heavy-by-word-word">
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
