'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-jelly-by-word {
  position: relative;
  display: inline-block;
}
.cool-living-jelly-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-jelly-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-jelly-by-word-word i {
  display: inline-block;
  font-style: inherit;
  transform-origin: 50% 100%;
  animation: cool-living-jelly-by-word-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-jelly-by-word-loop {
  0%,
  60%,
  100% {
    scale: 1 1;
  }
  15% {
    scale: 1.18 0.8;
  }
  30% {
    scale: 0.86 1.18;
  }
  45% {
    scale: 1.06 0.95;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-jelly-by-word,
  .cool-living-jelly-by-word *,
  .cool-living-jelly-by-word::before,
  .cool-living-jelly-by-word::after,
  .cool-living-jelly-by-word *::before,
  .cool-living-jelly-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface LivingJellyByWordProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Letters wobble like jelly, one word at a time, for as long as it is on screen. Screen readers get the plain text. */
export function LivingJellyByWord({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingJellyByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-living-jelly-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-jelly-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-living-jelly-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-jelly-by-word-word">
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
