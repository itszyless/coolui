'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-hex-dot-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-hex-dot-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-hex-dot-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-hex-dot-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-hex-dot-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-hex-dot-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 9;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-hex-dot-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-hex-dot-checkbox:has(:checked) .cool-hex-dot-checkbox-box {
  stroke: var(--color);
}
.cool-hex-dot-checkbox-mark {
  scale: 0;
  transition: scale 0.35s cubic-bezier(0.3, 1.7, 0.5, 1);
}
.cool-hex-dot-checkbox:has(:checked) .cool-hex-dot-checkbox-mark {
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-hex-dot-checkbox,
  .cool-hex-dot-checkbox *,
  .cool-hex-dot-checkbox::before,
  .cool-hex-dot-checkbox::after,
  .cool-hex-dot-checkbox *::before,
  .cool-hex-dot-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface HexDotCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A dot grows in the middle on a six-sided box. The input underneath is native, so forms and labels work as usual. */
export function HexDotCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: HexDotCheckboxProps) {
  return (
    <label className="cool-hex-dot-checkbox-row">
      <style href="cool-hex-dot-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-hex-dot-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="cool-hex-dot-checkbox-box" d="M12 2.3 20.5 7.2v9.6L12 21.7 3.5 16.8V7.2Z" />
          <path className="cool-hex-dot-checkbox-mark" pathLength={1} d="M12 12h.01" />
        </svg>
      </span>
      {children}
    </label>
  )
}
