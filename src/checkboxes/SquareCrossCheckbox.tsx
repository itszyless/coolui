'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-square-cross-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-square-cross-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-square-cross-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-square-cross-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-square-cross-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-square-cross-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-square-cross-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-square-cross-checkbox:has(:checked) .cool-square-cross-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-square-cross-checkbox-mark {
  stroke-dasharray: 0.5;
  stroke-dashoffset: 0.5;
  transition: stroke-dashoffset 0.4s ease-out;
}
.cool-square-cross-checkbox:has(:checked) .cool-square-cross-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-square-cross-checkbox,
  .cool-square-cross-checkbox *,
  .cool-square-cross-checkbox::before,
  .cool-square-cross-checkbox::after,
  .cool-square-cross-checkbox *::before,
  .cool-square-cross-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SquareCrossCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** Two strokes cross out on a square box. The input underneath is native, so forms and labels work as usual. */
export function SquareCrossCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: SquareCrossCheckboxProps) {
  return (
    <label className="cool-square-cross-checkbox-row">
      <style href="cool-square-cross-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-square-cross-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-square-cross-checkbox-box"
            d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"
          />
          <path className="cool-square-cross-checkbox-mark" pathLength={1} d="M8 8l8 8M16 8l-8 8" />
        </svg>
      </span>
      {children}
    </label>
  )
}
