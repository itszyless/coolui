'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-rolling-underlined-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-rolling-underlined-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-rolling-underlined-counter-cell {
  height: 1.15em;
  box-sizing: content-box;
}
.cool-rolling-underlined-counter-reel {
  display: grid;
  transition: translate var(--time) cubic-bezier(0.3, 0.9, 0.2, 1);
}
.cool-rolling-underlined-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-rolling-underlined-counter-cell {
  margin: 0 0.04em;
  box-shadow: 0 0.06em 0 var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-rolling-underlined-counter,
  .cool-rolling-underlined-counter *,
  .cool-rolling-underlined-counter::before,
  .cool-rolling-underlined-counter::after,
  .cool-rolling-underlined-counter *::before,
  .cool-rolling-underlined-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RollingUnderlinedCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits roll up like an odometer, over a coloured rule. Pass a number, or a string you have formatted yourself. */
export function RollingUnderlinedCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: RollingUnderlinedCounterProps) {
  return (
    <span
      className="cool-rolling-underlined-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-rolling-underlined-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-rolling-underlined-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <span key={all.length - i} className="cool-rolling-underlined-counter-cell">
            {/\d/.test(char) ? (
              <span
                className="cool-rolling-underlined-counter-reel"
                style={{ translate: `0 ${-Number(char) * 1.15}em` }}
              >
                {'0123456789'.split('').map((digit) => (
                  <span key={digit}>{digit}</span>
                ))}
              </span>
            ) : (
              char
            )}
          </span>
        ))}
      </span>
    </span>
  )
}
