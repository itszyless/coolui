'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-leaf-slash-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-leaf-slash-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-leaf-slash-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-leaf-slash-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-leaf-slash-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-leaf-slash-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-leaf-slash-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-leaf-slash-checkbox:has(:checked) .cool-leaf-slash-checkbox-box {
  stroke: var(--color);
}
.cool-leaf-slash-checkbox-mark {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.3s ease-out;
}
.cool-leaf-slash-checkbox:has(:checked) .cool-leaf-slash-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-leaf-slash-checkbox,
  .cool-leaf-slash-checkbox *,
  .cool-leaf-slash-checkbox::before,
  .cool-leaf-slash-checkbox::after,
  .cool-leaf-slash-checkbox *::before,
  .cool-leaf-slash-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface LeafSlashCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** One diagonal cuts through on a leaf-shaped box. The input underneath is native, so forms and labels work as usual. */
export function LeafSlashCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: LeafSlashCheckboxProps) {
  return (
    <label className="cool-leaf-slash-checkbox-row">
      <style href="cool-leaf-slash-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-leaf-slash-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="cool-leaf-slash-checkbox-box" d="M3 3h11a7 7 0 0 1 7 7v11H10a7 7 0 0 1-7-7Z" />
          <path className="cool-leaf-slash-checkbox-mark" pathLength={1} d="M7 17 17 7" />
        </svg>
      </span>
      {children}
    </label>
  )
}
