'use client'

import { useState, type CSSProperties } from 'react'

const css = `
.cool-melting-glass-counter {
  display: inline-flex;
  font-size: var(--size);
  font-weight: 600;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}
.cool-melting-glass-counter-cell {
  position: relative;
  display: inline-grid;
  overflow: hidden;
}
.cool-melting-glass-counter-cell > span {
  grid-area: 1 / 1;
  text-align: center;
}
.cool-melting-glass-counter-in {
  animation: cool-melting-glass-counter-in var(--time) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-melting-glass-counter-out {
  animation: cool-melting-glass-counter-out var(--time) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes cool-melting-glass-counter-in {
  from {
    filter: blur(0.25em);
    opacity: 0;
  }
}
@keyframes cool-melting-glass-counter-out {
  to {
    filter: blur(0.25em);
    opacity: 0;
  }
}
.cool-melting-glass-counter-read {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.cool-melting-glass-counter {
  padding: 0.12em 0.24em;
  border-radius: 0.26em;
  background: linear-gradient(#0c0c0e, #26262b 50%, #0c0c0e);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
.cool-melting-glass-counter-cell {
  mask: linear-gradient(transparent, #000 30% 70%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  .cool-melting-glass-counter,
  .cool-melting-glass-counter *,
  .cool-melting-glass-counter::before,
  .cool-melting-glass-counter::after,
  .cool-melting-glass-counter *::before,
  .cool-melting-glass-counter *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-melting-glass-counter-out {
    display: none;
  }
}
`

/** One character that animates whenever it changes. */
function Cell({ char }: { char: string }) {
  const [now, setNow] = useState({ char, old: '', turn: 0 })
  if (char !== now.char) setNow({ char, old: now.char, turn: now.turn + 1 })
  return (
    <span className="cool-melting-glass-counter-cell">
      <span key={now.turn} className={now.turn ? 'cool-melting-glass-counter-in' : ''}>
        {now.char}
      </span>
      {now.turn > 0 && (
        <span key={`old-${now.turn}`} className="cool-melting-glass-counter-out">
          {now.old}
        </span>
      )}
    </span>
  )
}

export interface MeltingGlassCounterProps {
  value: number | string
  /** Font size in px. */
  size?: number
  duration?: number
  color?: string
}

/** Digits melt into each other, behind one curved pane. Pass a number, or a string you have formatted yourself. */
export function MeltingGlassCounter({
  value,
  size = 48,
  duration = 0.55,
  color = '#a5b4fc',
}: MeltingGlassCounterProps) {
  return (
    <span
      className="cool-melting-glass-counter"
      style={{ '--size': `${size}px`, '--time': `${duration}s`, '--color': color } as CSSProperties}
    >
      <style href="cool-melting-glass-counter" precedence="medium">
        {css}
      </style>
      <span className="cool-melting-glass-counter-read">{value}</span>
      <span aria-hidden="true" style={{ display: 'contents' }}>
        {[...String(value)].map((char, i, all) => (
          <Cell key={all.length - i} char={char} />
        ))}
      </span>
    </span>
  )
}
