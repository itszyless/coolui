'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-square-dot-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-square-dot-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-square-dot-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-square-dot-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-square-dot-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-square-dot-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 9;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-square-dot-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-square-dot-checkbox:has(:checked) .cool-square-dot-checkbox-box {
  stroke: var(--color);
}
.cool-square-dot-checkbox-mark {
  scale: 0;
  transition: scale 0.35s cubic-bezier(0.3, 1.7, 0.5, 1);
}
.cool-square-dot-checkbox:has(:checked) .cool-square-dot-checkbox-mark {
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-square-dot-checkbox,
  .cool-square-dot-checkbox *,
  .cool-square-dot-checkbox::before,
  .cool-square-dot-checkbox::after,
  .cool-square-dot-checkbox *::before,
  .cool-square-dot-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SquareDotCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A dot grows in the middle on a square box. The input underneath is native, so forms and labels work as usual. */
export function SquareDotCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: SquareDotCheckboxProps) {
  return (
    <label className="cool-square-dot-checkbox-row">
      <style href="cool-square-dot-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-square-dot-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-square-dot-checkbox-box"
            d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"
          />
          <path className="cool-square-dot-checkbox-mark" pathLength={1} d="M12 12h.01" />
        </svg>
      </span>
      {children}
    </label>
  )
}
