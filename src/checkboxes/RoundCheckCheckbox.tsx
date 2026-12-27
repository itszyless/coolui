'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-round-check-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-round-check-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-round-check-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-round-check-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-round-check-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-round-check-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-round-check-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-round-check-checkbox:has(:checked) .cool-round-check-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-round-check-checkbox-mark {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.35s 0.08s ease-out;
}
.cool-round-check-checkbox:has(:checked) .cool-round-check-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-round-check-checkbox,
  .cool-round-check-checkbox *,
  .cool-round-check-checkbox::before,
  .cool-round-check-checkbox::after,
  .cool-round-check-checkbox *::before,
  .cool-round-check-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RoundCheckCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A tick draws itself in on a round box. The input underneath is native, so forms and labels work as usual. */
export function RoundCheckCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: RoundCheckCheckboxProps) {
  return (
    <label className="cool-round-check-checkbox-row">
      <style href="cool-round-check-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-round-check-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-round-check-checkbox-box"
            d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Z"
          />
          <path className="cool-round-check-checkbox-mark" pathLength={1} d="M7 12.5l3.4 3.5L17 8.5" />
        </svg>
      </span>
      {children}
    </label>
  )
}
