'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-hex-spin-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-hex-spin-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-hex-spin-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-hex-spin-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-hex-spin-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-hex-spin-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-hex-spin-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-hex-spin-checkbox:has(:checked) .cool-hex-spin-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-hex-spin-checkbox-mark {
  rotate: -200deg;
  scale: 0;
  transition:
    rotate 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
    scale 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-hex-spin-checkbox:has(:checked) .cool-hex-spin-checkbox-mark {
  rotate: 0deg;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-hex-spin-checkbox,
  .cool-hex-spin-checkbox *,
  .cool-hex-spin-checkbox::before,
  .cool-hex-spin-checkbox::after,
  .cool-hex-spin-checkbox *::before,
  .cool-hex-spin-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface HexSpinCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A tick spins into place on a six-sided box. The input underneath is native, so forms and labels work as usual. */
export function HexSpinCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: HexSpinCheckboxProps) {
  return (
    <label className="cool-hex-spin-checkbox-row">
      <style href="cool-hex-spin-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-hex-spin-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="cool-hex-spin-checkbox-box" d="M12 2.3 20.5 7.2v9.6L12 21.7 3.5 16.8V7.2Z" />
          <path className="cool-hex-spin-checkbox-mark" pathLength={1} d="M7 12.5l3.4 3.5L17 8.5" />
        </svg>
      </span>
      {children}
    </label>
  )
}
