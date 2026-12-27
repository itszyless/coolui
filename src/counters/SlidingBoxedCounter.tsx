'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-sliding-boxed-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-sliding-boxed-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-sliding-boxed-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-sliding-boxed-counter-in {
  animation: cool-sliding-boxed-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-sliding-boxed-counter-out {
  animation: cool-sliding-boxed-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-sliding-boxed-counter-in {
  from {
    translate: 0.7em 0;
    opacity: 0;
  }
}
@keyframes cool-sliding-boxed-counter-out {
  to {
    translate: -0.7em 0;
    opacity: 0;
  }
}
.cool-sliding-boxed-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-sliding-boxed-counter-cell {
  margin: 0 0.05em;
  padding: 0.12em 0.1em;
  border-radius: 0.18em;
  background: #26262b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
}
@media (prefers-reduced-motion: reduce) {
  .cool-sliding-boxed-counter,
  .cool-sliding-boxed-counter *,
  .cool-sliding-boxed-counter::before,
  .cool-sliding-boxed-counter::after,
  .cool-sliding-boxed-counter *::before,
  .cool-sliding-boxed-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-sliding-boxed-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-sliding-boxed-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-sliding-boxed-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-sliding-boxed-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface SlidingBoxedCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits slide past sideways, in separate boxes. Pass a number, or a string you have formatted yourself. */
export function SlidingBoxedCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: SlidingBoxedCounterProps) {
  return (
    <span
      className="cool-sliding-boxed-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-sliding-boxed-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-sliding-boxed-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
