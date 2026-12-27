'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-flower-cross-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-flower-cross-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-flower-cross-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-flower-cross-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-flower-cross-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-flower-cross-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-flower-cross-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-flower-cross-checkbox:has(:checked) .cool-flower-cross-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-flower-cross-checkbox-mark {
  stroke-dasharray: 0.5;
  stroke-dashoffset: 0.5;
  transition: stroke-dashoffset 0.4s ease-out;
}
.cool-flower-cross-checkbox:has(:checked) .cool-flower-cross-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-flower-cross-checkbox,
  .cool-flower-cross-checkbox *,
  .cool-flower-cross-checkbox::before,
  .cool-flower-cross-checkbox::after,
  .cool-flower-cross-checkbox *::before,
  .cool-flower-cross-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface FlowerCrossCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** Two strokes cross out on a scalloped box. The input underneath is native, so forms and labels work as usual. */
export function FlowerCrossCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: FlowerCrossCheckboxProps) {
  return (
    <label className="cool-flower-cross-checkbox-row">
      <style href="cool-flower-cross-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-flower-cross-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-flower-cross-checkbox-box"
            d="M12 2.5a3.6 3.6 0 0 1 3.3 2.1 3.6 3.6 0 0 1 4.1 4.1 3.6 3.6 0 0 1 0 6.6 3.6 3.6 0 0 1-4.1 4.1 3.6 3.6 0 0 1-6.6 0 3.6 3.6 0 0 1-4.1-4.1 3.6 3.6 0 0 1 0-6.6 3.6 3.6 0 0 1 4.1-4.1A3.6 3.6 0 0 1 12 2.5Z"
          />
          <path className="cool-flower-cross-checkbox-mark" pathLength={1} d="M8 8l8 8M16 8l-8 8" />
        </svg>
      </span>
      {children}
    </label>
  )
}
