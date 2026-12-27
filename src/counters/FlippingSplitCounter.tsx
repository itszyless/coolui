'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-flipping-split-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-flipping-split-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-flipping-split-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-flipping-split-counter-in {
  animation: cool-flipping-split-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-flipping-split-counter-out {
  animation: cool-flipping-split-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-flipping-split-counter-in {
  from {
    transform: perspective(3em) rotateX(-90deg);
    opacity: 0;
  }
}
@keyframes cool-flipping-split-counter-out {
  to {
    transform: perspective(3em) rotateX(90deg);
    opacity: 0;
  }
}
.cool-flipping-split-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-flipping-split-counter-cell {
  margin: 0 0.05em;
  padding: 0.14em 0.12em;
  border-radius: 0.14em;
  background: linear-gradient(#2e2e34 50%, #202024 50%);
}
.cool-flipping-split-counter-cell::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1.5px;
  background: #0b0b0c;
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-split-counter,
  .cool-flipping-split-counter *,
  .cool-flipping-split-counter::before,
  .cool-flipping-split-counter::after,
  .cool-flipping-split-counter *::before,
  .cool-flipping-split-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-split-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-flipping-split-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-flipping-split-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-flipping-split-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface FlippingSplitCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits flip over, on split-flap cards. Pass a number, or a string you have formatted yourself. */
export function FlippingSplitCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: FlippingSplitCounterProps) {
  return (
    <span
      className="cool-flipping-split-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-flipping-split-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-flipping-split-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
