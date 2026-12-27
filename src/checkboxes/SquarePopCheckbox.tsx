'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-square-pop-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-square-pop-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-square-pop-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-square-pop-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-square-pop-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-square-pop-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-square-pop-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-square-pop-checkbox:has(:checked) .cool-square-pop-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-square-pop-checkbox-mark {
  scale: 0;
  transition: scale 0.4s cubic-bezier(0.3, 2.2, 0.5, 1);
}
.cool-square-pop-checkbox:has(:checked) .cool-square-pop-checkbox-mark {
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-square-pop-checkbox,
  .cool-square-pop-checkbox *,
  .cool-square-pop-checkbox::before,
  .cool-square-pop-checkbox::after,
  .cool-square-pop-checkbox *::before,
  .cool-square-pop-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SquarePopCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A tick pops in too big and settles on a square box. The input underneath is native, so forms and labels work as usual. */
export function SquarePopCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: SquarePopCheckboxProps) {
  return (
    <label className="cool-square-pop-checkbox-row">
      <style href="cool-square-pop-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-square-pop-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-square-pop-checkbox-box"
            d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"
          />
          <path className="cool-square-pop-checkbox-mark" pathLength={1} d="M7 12.5l3.4 3.5L17 8.5" />
        </svg>
      </span>
      {children}
    </label>
  )
}
