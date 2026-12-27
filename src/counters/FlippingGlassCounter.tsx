'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-flipping-glass-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-flipping-glass-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-flipping-glass-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-flipping-glass-counter-in {
  animation: cool-flipping-glass-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-flipping-glass-counter-out {
  animation: cool-flipping-glass-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-flipping-glass-counter-in {
  from {
    transform: perspective(3em) rotateX(-90deg);
    opacity: 0;
  }
}
@keyframes cool-flipping-glass-counter-out {
  to {
    transform: perspective(3em) rotateX(90deg);
    opacity: 0;
  }
}
.cool-flipping-glass-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-flipping-glass-counter {
  padding: 0.12em 0.24em;
  border-radius: 0.26em;
  background: linear-gradient(#0c0c0e, #26262b 50%, #0c0c0e);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
.cool-flipping-glass-counter-cell {
  mask: linear-gradient(transparent, #000 30% 70%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-glass-counter,
  .cool-flipping-glass-counter *,
  .cool-flipping-glass-counter::before,
  .cool-flipping-glass-counter::after,
  .cool-flipping-glass-counter *::before,
  .cool-flipping-glass-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-flipping-glass-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-flipping-glass-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-flipping-glass-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-flipping-glass-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface FlippingGlassCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits flip over, behind one curved pane. Pass a number, or a string you have formatted yourself. */
export function FlippingGlassCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: FlippingGlassCounterProps) {
  return (
    <span
      className="cool-flipping-glass-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-flipping-glass-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-flipping-glass-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
