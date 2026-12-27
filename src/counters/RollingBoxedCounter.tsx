'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-rolling-boxed-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-rolling-boxed-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-rolling-boxed-counter-cell {
  height: 1.15em;
  box-sizing: content-box;
}
.cool-rolling-boxed-counter-reel {
  display: grid;
  transition: translate var(--time) cubic-bezier(0.3, 0.9, 0.2, 1);
}
.cool-rolling-boxed-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-rolling-boxed-counter-cell {
  margin: 0 0.05em;
  padding: 0.12em 0.1em;
  border-radius: 0.18em;
  background: #26262b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
}
@media (prefers-reduced-motion: reduce) {
  .cool-rolling-boxed-counter,
  .cool-rolling-boxed-counter *,
  .cool-rolling-boxed-counter::before,
  .cool-rolling-boxed-counter::after,
  .cool-rolling-boxed-counter *::before,
  .cool-rolling-boxed-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RollingBoxedCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits roll up like an odometer, in separate boxes. Pass a number, or a string you have formatted yourself. */
export function RollingBoxedCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: RollingBoxedCounterProps) {
  return (
    <span
      className="cool-rolling-boxed-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-rolling-boxed-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-rolling-boxed-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <span key={all.length - i} className="cool-rolling-boxed-counter-cell">
            {/\d/.test(char) ? (
              <span
                className="cool-rolling-boxed-counter-reel"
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
