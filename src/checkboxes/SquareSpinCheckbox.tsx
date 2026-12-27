'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-square-spin-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-square-spin-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-square-spin-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-square-spin-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-square-spin-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-square-spin-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-square-spin-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-square-spin-checkbox:has(:checked) .cool-square-spin-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-square-spin-checkbox-mark {
  rotate: -200deg;
  scale: 0;
  transition:
    rotate 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
    scale 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-square-spin-checkbox:has(:checked) .cool-square-spin-checkbox-mark {
  rotate: 0deg;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-square-spin-checkbox,
  .cool-square-spin-checkbox *,
  .cool-square-spin-checkbox::before,
  .cool-square-spin-checkbox::after,
  .cool-square-spin-checkbox *::before,
  .cool-square-spin-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SquareSpinCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A tick spins into place on a square box. The input underneath is native, so forms and labels work as usual. */
export function SquareSpinCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: SquareSpinCheckboxProps) {
  return (
    <label className="cool-square-spin-checkbox-row">
      <style href="cool-square-spin-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-square-spin-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-square-spin-checkbox-box"
            d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"
          />
          <path className="cool-square-spin-checkbox-mark" pathLength={1} d="M7 12.5l3.4 3.5L17 8.5" />
        </svg>
      </span>
      {children}
    </label>
  )
}
