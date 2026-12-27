'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-flipping-boxed-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-flipping-boxed-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-flipping-boxed-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-flipping-boxed-counter-in {
  animation: cool-flipping-boxed-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-flipping-boxed-counter-out {
  animation: cool-flipping-boxed-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-flipping-boxed-counter-in {
  from {
    transform: perspective(3em) rotateX(-90deg);
    opacity: 0;
  }
}
@keyframes cool-flipping-boxed-counter-out {
  to {
    transform: perspective(3em) rotateX(90deg);
    opacity: 0;
  }
}
.cool-flipping-boxed-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-flipping-boxed-counter-cell {
  margin: 0 0.05em;
  padding: 0.12em 0.1em;
  border-radius: 0.18em;
  background: #26262b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-boxed-counter,
  .cool-flipping-boxed-counter *,
  .cool-flipping-boxed-counter::before,
  .cool-flipping-boxed-counter::after,
  .cool-flipping-boxed-counter *::before,
  .cool-flipping-boxed-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-boxed-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-flipping-boxed-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-flipping-boxed-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-flipping-boxed-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface FlippingBoxedCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits flip over, in separate boxes. Pass a number, or a string you have formatted yourself. */
export function FlippingBoxedCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: FlippingBoxedCounterProps) {
  return (
    <span
      className="cool-flipping-boxed-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-flipping-boxed-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-flipping-boxed-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
