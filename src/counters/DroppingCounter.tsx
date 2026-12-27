'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-dropping-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-dropping-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-dropping-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-dropping-counter-in {
  animation: cool-dropping-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-dropping-counter-out {
  animation: cool-dropping-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-dropping-counter-in {
  from {
    translate: 0 -1em;
    opacity: 0;
  }
}
@keyframes cool-dropping-counter-out {
  to {
    translate: 0 1em;
    opacity: 0;
  }
}
.cool-dropping-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (prefers-reduced-motion: reduce) {
  .cool-dropping-counter,
  .cool-dropping-counter *,
  .cool-dropping-counter::before,
  .cool-dropping-counter::after,
  .cool-dropping-counter *::before,
  .cool-dropping-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-dropping-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-dropping-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-dropping-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-dropping-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface DroppingCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits drop in and push the old ones out, in plain type. Pass a number, or a string you have formatted yourself. */
export function DroppingCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: DroppingCounterProps) {
  return (
    <span
      className="cool-dropping-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-dropping-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-dropping-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
