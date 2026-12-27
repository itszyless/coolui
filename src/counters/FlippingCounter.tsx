'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-flipping-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-flipping-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-flipping-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-flipping-counter-in {
  animation: cool-flipping-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-flipping-counter-out {
  animation: cool-flipping-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-flipping-counter-in {
  from {
    transform: perspective(3em) rotateX(-90deg);
    opacity: 0;
  }
}
@keyframes cool-flipping-counter-out {
  to {
    transform: perspective(3em) rotateX(90deg);
    opacity: 0;
  }
}
.cool-flipping-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (prefers-reduced-motion: reduce) {
  .cool-flipping-counter,
  .cool-flipping-counter *,
  .cool-flipping-counter::before,
  .cool-flipping-counter::after,
  .cool-flipping-counter *::before,
  .cool-flipping-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-flipping-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-flipping-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-flipping-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface FlippingCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits flip over, in plain type. Pass a number, or a string you have formatted yourself. */
export function FlippingCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: FlippingCounterProps) {
  return (
    <span
      className="cool-flipping-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-flipping-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-flipping-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
