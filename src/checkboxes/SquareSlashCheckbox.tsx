'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-square-slash-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-square-slash-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-square-slash-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-square-slash-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-square-slash-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-square-slash-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-square-slash-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-square-slash-checkbox:has(:checked) .cool-square-slash-checkbox-box {
  stroke: var(--color);
}
.cool-square-slash-checkbox-mark {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.3s ease-out;
}
.cool-square-slash-checkbox:has(:checked) .cool-square-slash-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-square-slash-checkbox,
  .cool-square-slash-checkbox *,
  .cool-square-slash-checkbox::before,
  .cool-square-slash-checkbox::after,
  .cool-square-slash-checkbox *::before,
  .cool-square-slash-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SquareSlashCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** One diagonal cuts through on a square box. The input underneath is native, so forms and labels work as usual. */
export function SquareSlashCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: SquareSlashCheckboxProps) {
  return (
    <label className="cool-square-slash-checkbox-row">
      <style href="cool-square-slash-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-square-slash-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-square-slash-checkbox-box"
            d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"
          />
          <path className="cool-square-slash-checkbox-mark" pathLength={1} d="M7 17 17 7" />
        </svg>
      </span>
      {children}
    </label>
  )
}
