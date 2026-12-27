'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-popping-boxed-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-popping-boxed-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-popping-boxed-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-popping-boxed-counter-in {
  animation: cool-popping-boxed-counter-in var(--time) cubic-bezier(0.3, 1.7, 0.5, 1);
}
.cool-popping-boxed-counter-out {
  animation: cool-popping-boxed-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-popping-boxed-counter-in {
  from {
    scale: 0.2;
    opacity: 0;
  }
}
@keyframes cool-popping-boxed-counter-out {
  to {
    scale: 1.6;
    opacity: 0;
  }
}
.cool-popping-boxed-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-popping-boxed-counter-cell {
  margin: 0 0.05em;
  padding: 0.12em 0.1em;
  border-radius: 0.18em;
  background: #26262b;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.09);
}
@media (prefers-reduced-motion: reduce) {
  .cool-popping-boxed-counter,
  .cool-popping-boxed-counter *,
  .cool-popping-boxed-counter::before,
  .cool-popping-boxed-counter::after,
  .cool-popping-boxed-counter *::before,
  .cool-popping-boxed-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-popping-boxed-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-popping-boxed-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-popping-boxed-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-popping-boxed-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface PoppingBoxedCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits pop into place, in separate boxes. Pass a number, or a string you have formatted yourself. */
export function PoppingBoxedCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: PoppingBoxedCounterProps) {
  return (
    <span
      className="cool-popping-boxed-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-popping-boxed-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-popping-boxed-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
