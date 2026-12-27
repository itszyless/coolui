'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-popping-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-popping-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-popping-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-popping-counter-in {
  animation: cool-popping-counter-in var(--time) cubic-bezier(0.3, 1.7, 0.5, 1);
}
.cool-popping-counter-out {
  animation: cool-popping-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-popping-counter-in {
  from {
    scale: 0.2;
    opacity: 0;
  }
}
@keyframes cool-popping-counter-out {
  to {
    scale: 1.6;
    opacity: 0;
  }
}
.cool-popping-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (prefers-reduced-motion: reduce) {
  .cool-popping-counter,
  .cool-popping-counter *,
  .cool-popping-counter::before,
  .cool-popping-counter::after,
  .cool-popping-counter *::before,
  .cool-popping-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-popping-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-popping-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-popping-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-popping-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface PoppingCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits pop into place, in plain type. Pass a number, or a string you have formatted yourself. */
export function PoppingCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: PoppingCounterProps) {
  return (
    <span
      className="cool-popping-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-popping-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-popping-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
