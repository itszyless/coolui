'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-flower-dot-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-flower-dot-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-flower-dot-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-flower-dot-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-flower-dot-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-flower-dot-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 9;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-flower-dot-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-flower-dot-checkbox:has(:checked) .cool-flower-dot-checkbox-box {
  stroke: var(--color);
}
.cool-flower-dot-checkbox-mark {
  scale: 0;
  transition: scale 0.35s cubic-bezier(0.3, 1.7, 0.5, 1);
}
.cool-flower-dot-checkbox:has(:checked) .cool-flower-dot-checkbox-mark {
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-flower-dot-checkbox,
  .cool-flower-dot-checkbox *,
  .cool-flower-dot-checkbox::before,
  .cool-flower-dot-checkbox::after,
  .cool-flower-dot-checkbox *::before,
  .cool-flower-dot-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface FlowerDotCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A dot grows in the middle on a scalloped box. The input underneath is native, so forms and labels work as usual. */
export function FlowerDotCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: FlowerDotCheckboxProps) {
  return (
    <label className="cool-flower-dot-checkbox-row">
      <style href="cool-flower-dot-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-flower-dot-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-flower-dot-checkbox-box"
            d="M12 2.5a3.6 3.6 0 0 1 3.3 2.1 3.6 3.6 0 0 1 4.1 4.1 3.6 3.6 0 0 1 0 6.6 3.6 3.6 0 0 1-4.1 4.1 3.6 3.6 0 0 1-6.6 0 3.6 3.6 0 0 1-4.1-4.1 3.6 3.6 0 0 1 0-6.6 3.6 3.6 0 0 1 4.1-4.1A3.6 3.6 0 0 1 12 2.5Z"
          />
          <path className="cool-flower-dot-checkbox-mark" pathLength={1} d="M12 12h.01" />
        </svg>
      </span>
      {children}
    </label>
  )
}
