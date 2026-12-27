'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-wave-by-word {
  position: relative;
  display: inline-block;
}
.cool-living-wave-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-wave-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-wave-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-wave-by-word-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-wave-by-word-loop {
  0%,
  60%,
  100% {
    translate: 0 0;
  }
  30% {
    translate: 0 -0.28em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-wave-by-word,
  .cool-living-wave-by-word *,
  .cool-living-wave-by-word::before,
  .cool-living-wave-by-word::after,
  .cool-living-wave-by-word *::before,
  .cool-living-wave-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface LivingWaveByWordProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** A wave runs under the letters, one word at a time, for as long as it is on screen. Screen readers get the plain text. */
export function LivingWaveByWord({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingWaveByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-living-wave-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-wave-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-living-wave-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-wave-by-word-word">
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
