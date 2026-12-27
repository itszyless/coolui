'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-sliding-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-sliding-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-sliding-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-sliding-counter-in {
  animation: cool-sliding-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-sliding-counter-out {
  animation: cool-sliding-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-sliding-counter-in {
  from {
    translate: 0.7em 0;
    opacity: 0;
  }
}
@keyframes cool-sliding-counter-out {
  to {
    translate: -0.7em 0;
    opacity: 0;
  }
}
.cool-sliding-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (prefers-reduced-motion: reduce) {
  .cool-sliding-counter,
  .cool-sliding-counter *,
  .cool-sliding-counter::before,
  .cool-sliding-counter::after,
  .cool-sliding-counter *::before,
  .cool-sliding-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sliding-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-sliding-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-sliding-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-sliding-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface SlidingCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits slide past sideways, in plain type. Pass a number, or a string you have formatted yourself. */
export function SlidingCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: SlidingCounterProps) {
  return (
    <span
      className="cool-sliding-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-sliding-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-sliding-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
