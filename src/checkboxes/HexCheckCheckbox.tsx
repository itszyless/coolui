'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-hex-check-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-hex-check-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-hex-check-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-hex-check-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-hex-check-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-hex-check-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-hex-check-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-hex-check-checkbox:has(:checked) .cool-hex-check-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-hex-check-checkbox-mark {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.35s 0.08s ease-out;
}
.cool-hex-check-checkbox:has(:checked) .cool-hex-check-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-hex-check-checkbox,
  .cool-hex-check-checkbox *,
  .cool-hex-check-checkbox::before,
  .cool-hex-check-checkbox::after,
  .cool-hex-check-checkbox *::before,
  .cool-hex-check-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface HexCheckCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A tick draws itself in on a six-sided box. The input underneath is native, so forms and labels work as usual. */
export function HexCheckCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: HexCheckCheckboxProps) {
  return (
    <label className="cool-hex-check-checkbox-row">
      <style href="cool-hex-check-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-hex-check-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="cool-hex-check-checkbox-box" d="M12 2.3 20.5 7.2v9.6L12 21.7 3.5 16.8V7.2Z" />
          <path className="cool-hex-check-checkbox-mark" pathLength={1} d="M7 12.5l3.4 3.5L17 8.5" />
        </svg>
      </span>
      {children}
    </label>
  )
}
