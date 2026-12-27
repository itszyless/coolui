'use client'

import { Fragment, type CSSProperties } from 'react'

const css = `
.cool-living-spectrum-by-word {
  position: relative;
  display: inline-block;
}
.cool-living-spectrum-by-word-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.cool-living-spectrum-by-word-word {
  display: inline-block;
  white-space: nowrap;
}
.cool-living-spectrum-by-word-word i {
  display: inline-block;
  font-style: inherit;
  animation: cool-living-spectrum-by-word-loop var(--duration) ease-in-out infinite;
}
@keyframes cool-living-spectrum-by-word-loop {
  0%,
  100% {
    color: #5eead4;
  }
  33% {
    color: #818cf8;
  }
  66% {
    color: #f472b6;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-living-spectrum-by-word,
  .cool-living-spectrum-by-word *,
  .cool-living-spectrum-by-word::before,
  .cool-living-spectrum-by-word::after,
  .cool-living-spectrum-by-word *::before,
  .cool-living-spectrum-by-word *::after {
    animation: none !important;
  }
}
`

/** When each letter starts, counted in steps. */
function rank(word: number) {
  return word * 4
}

export interface LivingSpectrumByWordProps {
  text: string
  /** Seconds per round. */
  duration?: number
  /** Seconds between letters. */
  stagger?: number
  running?: boolean
}

/** Colour flows through the letters, one word at a time, for as long as it is on screen. Screen readers get the plain text. */
export function LivingSpectrumByWord({
  text,
  duration = 2,
  stagger = 0.07,
  running = true,
}: LivingSpectrumByWordProps) {
  const words = text.split(' ')

  return (
    <span className="cool-living-spectrum-by-word" style={{ '--duration': `${duration}s` } as CSSProperties}>
      <style href="cool-living-spectrum-by-word" precedence="medium">
        {css}
      </style>
      <span className="cool-living-spectrum-by-word-read">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            <span className="cool-living-spectrum-by-word-word">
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
