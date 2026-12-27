'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-melting-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-melting-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-melting-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-melting-counter-in {
  animation: cool-melting-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-melting-counter-out {
  animation: cool-melting-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-melting-counter-in {
  from {
    filter: blur(0.25em);
    opacity: 0;
  }
}
@keyframes cool-melting-counter-out {
  to {
    filter: blur(0.25em);
    opacity: 0;
  }
}
.cool-melting-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (prefers-reduced-motion: reduce) {
  .cool-melting-counter,
  .cool-melting-counter *,
  .cool-melting-counter::before,
  .cool-melting-counter::after,
  .cool-melting-counter *::before,
  .cool-melting-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-melting-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-melting-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-melting-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-melting-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface MeltingCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits melt into each other, in plain type. Pass a number, or a string you have formatted yourself. */
export function MeltingCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: MeltingCounterProps) {
  return (
    <span
      className="cool-melting-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-melting-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-melting-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
