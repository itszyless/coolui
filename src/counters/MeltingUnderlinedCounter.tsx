'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-melting-underlined-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-melting-underlined-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-melting-underlined-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-melting-underlined-counter-in {
  animation: cool-melting-underlined-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-melting-underlined-counter-out {
  animation: cool-melting-underlined-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-melting-underlined-counter-in {
  from {
    filter: blur(0.25em);
    opacity: 0;
  }
}
@keyframes cool-melting-underlined-counter-out {
  to {
    filter: blur(0.25em);
    opacity: 0;
  }
}
.cool-melting-underlined-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-melting-underlined-counter-cell {
  margin: 0 0.04em;
  box-shadow: 0 0.06em 0 var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-melting-underlined-counter,
  .cool-melting-underlined-counter *,
  .cool-melting-underlined-counter::before,
  .cool-melting-underlined-counter::after,
  .cool-melting-underlined-counter *::before,
  .cool-melting-underlined-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-melting-underlined-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-melting-underlined-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-melting-underlined-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-melting-underlined-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface MeltingUnderlinedCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits melt into each other, over a coloured rule. Pass a number, or a string you have formatted yourself. */
export function MeltingUnderlinedCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: MeltingUnderlinedCounterProps) {
  return (
    <span
      className="cool-melting-underlined-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-melting-underlined-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-melting-underlined-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
