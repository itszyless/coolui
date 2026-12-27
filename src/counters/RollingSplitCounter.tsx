'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-rolling-split-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-rolling-split-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-rolling-split-counter-cell {
  height: 1.15em;
  box-sizing: content-box;
}
.cool-rolling-split-counter-reel {
  display: grid;
  transition: translate var(--time) cubic-bezier(0.3, 0.9, 0.2, 1);
}
.cool-rolling-split-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-rolling-split-counter-cell {
  margin: 0 0.05em;
  padding: 0.14em 0.12em;
  border-radius: 0.14em;
  background: linear-gradient(#2e2e34 50%, #202024 50%);
}
.cool-rolling-split-counter-cell::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1.5px;
  background: #0b0b0c;
}
@media (prefers-reduced-motion: reduce) {
  .cool-rolling-split-counter,
  .cool-rolling-split-counter *,
  .cool-rolling-split-counter::before,
  .cool-rolling-split-counter::after,
  .cool-rolling-split-counter *::before,
  .cool-rolling-split-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RollingSplitCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits roll up like an odometer, on split-flap cards. Pass a number, or a string you have formatted yourself. */
export function RollingSplitCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: RollingSplitCounterProps) {
  return (
    <span
      className="cool-rolling-split-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-rolling-split-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-rolling-split-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <span key={all.length - i} className="cool-rolling-split-counter-cell">
            {/\d/.test(char) ? (
              <span
                className="cool-rolling-split-counter-reel"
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
