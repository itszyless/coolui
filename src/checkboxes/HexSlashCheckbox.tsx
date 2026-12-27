'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-hex-slash-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-hex-slash-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-hex-slash-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-hex-slash-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-hex-slash-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-hex-slash-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-hex-slash-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-hex-slash-checkbox:has(:checked) .cool-hex-slash-checkbox-box {
  stroke: var(--color);
}
.cool-hex-slash-checkbox-mark {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.3s ease-out;
}
.cool-hex-slash-checkbox:has(:checked) .cool-hex-slash-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-hex-slash-checkbox,
  .cool-hex-slash-checkbox *,
  .cool-hex-slash-checkbox::before,
  .cool-hex-slash-checkbox::after,
  .cool-hex-slash-checkbox *::before,
  .cool-hex-slash-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface HexSlashCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** One diagonal cuts through on a six-sided box. The input underneath is native, so forms and labels work as usual. */
export function HexSlashCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: HexSlashCheckboxProps) {
  return (
    <label className="cool-hex-slash-checkbox-row">
      <style href="cool-hex-slash-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-hex-slash-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="cool-hex-slash-checkbox-box" d="M12 2.3 20.5 7.2v9.6L12 21.7 3.5 16.8V7.2Z" />
          <path className="cool-hex-slash-checkbox-mark" pathLength={1} d="M7 17 17 7" />
        </svg>
      </span>
      {children}
    </label>
  )
}
