'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-diamond-cross-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-diamond-cross-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-diamond-cross-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-diamond-cross-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-diamond-cross-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-diamond-cross-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-diamond-cross-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-diamond-cross-checkbox:has(:checked) .cool-diamond-cross-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-diamond-cross-checkbox-mark {
  stroke-dasharray: 0.5;
  stroke-dashoffset: 0.5;
  transition: stroke-dashoffset 0.4s ease-out;
}
.cool-diamond-cross-checkbox:has(:checked) .cool-diamond-cross-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-diamond-cross-checkbox,
  .cool-diamond-cross-checkbox *,
  .cool-diamond-cross-checkbox::before,
  .cool-diamond-cross-checkbox::after,
  .cool-diamond-cross-checkbox *::before,
  .cool-diamond-cross-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface DiamondCrossCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** Two strokes cross out on a box on its corner. The input underneath is native, so forms and labels work as usual. */
export function DiamondCrossCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: DiamondCrossCheckboxProps) {
  return (
    <label className="cool-diamond-cross-checkbox-row">
      <style href="cool-diamond-cross-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-diamond-cross-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-diamond-cross-checkbox-box"
            d="M10.2 2.7a2.5 2.5 0 0 1 3.6 0l7.5 7.5a2.5 2.5 0 0 1 0 3.6l-7.5 7.5a2.5 2.5 0 0 1-3.6 0l-7.5-7.5a2.5 2.5 0 0 1 0-3.6Z"
          />
          <path className="cool-diamond-cross-checkbox-mark" pathLength={1} d="M8 8l8 8M16 8l-8 8" />
        </svg>
      </span>
      {children}
    </label>
  )
}
