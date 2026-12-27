'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-leaf-cross-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-leaf-cross-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-leaf-cross-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-leaf-cross-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-leaf-cross-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-leaf-cross-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-leaf-cross-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-leaf-cross-checkbox:has(:checked) .cool-leaf-cross-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-leaf-cross-checkbox-mark {
  stroke-dasharray: 0.5;
  stroke-dashoffset: 0.5;
  transition: stroke-dashoffset 0.4s ease-out;
}
.cool-leaf-cross-checkbox:has(:checked) .cool-leaf-cross-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-leaf-cross-checkbox,
  .cool-leaf-cross-checkbox *,
  .cool-leaf-cross-checkbox::before,
  .cool-leaf-cross-checkbox::after,
  .cool-leaf-cross-checkbox *::before,
  .cool-leaf-cross-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface LeafCrossCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** Two strokes cross out on a leaf-shaped box. The input underneath is native, so forms and labels work as usual. */
export function LeafCrossCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: LeafCrossCheckboxProps) {
  return (
    <label className="cool-leaf-cross-checkbox-row">
      <style href="cool-leaf-cross-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-leaf-cross-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="cool-leaf-cross-checkbox-box" d="M3 3h11a7 7 0 0 1 7 7v11H10a7 7 0 0 1-7-7Z" />
          <path className="cool-leaf-cross-checkbox-mark" pathLength={1} d="M8 8l8 8M16 8l-8 8" />
        </svg>
      </span>
      {children}
    </label>
  )
}
