'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-leaf-dot-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-leaf-dot-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-leaf-dot-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-leaf-dot-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-leaf-dot-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-leaf-dot-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 9;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-leaf-dot-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-leaf-dot-checkbox:has(:checked) .cool-leaf-dot-checkbox-box {
  stroke: var(--color);
}
.cool-leaf-dot-checkbox-mark {
  scale: 0;
  transition: scale 0.35s cubic-bezier(0.3, 1.7, 0.5, 1);
}
.cool-leaf-dot-checkbox:has(:checked) .cool-leaf-dot-checkbox-mark {
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-leaf-dot-checkbox,
  .cool-leaf-dot-checkbox *,
  .cool-leaf-dot-checkbox::before,
  .cool-leaf-dot-checkbox::after,
  .cool-leaf-dot-checkbox *::before,
  .cool-leaf-dot-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface LeafDotCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A dot grows in the middle on a leaf-shaped box. The input underneath is native, so forms and labels work as usual. */
export function LeafDotCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: LeafDotCheckboxProps) {
  return (
    <label className="cool-leaf-dot-checkbox-row">
      <style href="cool-leaf-dot-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-leaf-dot-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="cool-leaf-dot-checkbox-box" d="M3 3h11a7 7 0 0 1 7 7v11H10a7 7 0 0 1-7-7Z" />
          <path className="cool-leaf-dot-checkbox-mark" pathLength={1} d="M12 12h.01" />
        </svg>
      </span>
      {children}
    </label>
  )
}
