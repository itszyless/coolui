'use client'

import { type CSSProperties } from 'react'

const css = `
.cool-rolling-glass-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-rolling-glass-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-rolling-glass-counter-cell {
  height: 1.15em;
  box-sizing: content-box;
}
.cool-rolling-glass-counter-reel {
  display: grid;
  transition: translate var(--time) cubic-bezier(0.3, 0.9, 0.2, 1);
}
.cool-rolling-glass-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-rolling-glass-counter {
  padding: 0.12em 0.24em;
  border-radius: 0.26em;
  background: linear-gradient(#0c0c0e, #26262b 50%, #0c0c0e);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
.cool-rolling-glass-counter-cell {
  mask: linear-gradient(transparent, #000 30% 70%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  .cool-rolling-glass-counter,
  .cool-rolling-glass-counter *,
  .cool-rolling-glass-counter::before,
  .cool-rolling-glass-counter::after,
  .cool-rolling-glass-counter *::before,
  .cool-rolling-glass-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RollingGlassCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits roll up like an odometer, behind one curved pane. Pass a number, or a string you have formatted yourself. */
export function RollingGlassCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: RollingGlassCounterProps) {
  return (
    <span
      className="cool-rolling-glass-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-rolling-glass-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-rolling-glass-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <span key={all.length - i} className="cool-rolling-glass-counter-cell">
            {/\d/.test(char) ? (
              <span
                className="cool-rolling-glass-counter-reel"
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
