'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-diamond-dot-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-diamond-dot-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-diamond-dot-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-diamond-dot-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-diamond-dot-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-diamond-dot-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 9;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-diamond-dot-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-diamond-dot-checkbox:has(:checked) .cool-diamond-dot-checkbox-box {
  stroke: var(--color);
}
.cool-diamond-dot-checkbox-mark {
  scale: 0;
  transition: scale 0.35s cubic-bezier(0.3, 1.7, 0.5, 1);
}
.cool-diamond-dot-checkbox:has(:checked) .cool-diamond-dot-checkbox-mark {
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-diamond-dot-checkbox,
  .cool-diamond-dot-checkbox *,
  .cool-diamond-dot-checkbox::before,
  .cool-diamond-dot-checkbox::after,
  .cool-diamond-dot-checkbox *::before,
  .cool-diamond-dot-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface DiamondDotCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A dot grows in the middle on a box on its corner. The input underneath is native, so forms and labels work as usual. */
export function DiamondDotCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: DiamondDotCheckboxProps) {
  return (
    <label className="cool-diamond-dot-checkbox-row">
      <style href="cool-diamond-dot-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-diamond-dot-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-diamond-dot-checkbox-box"
            d="M10.2 2.7a2.5 2.5 0 0 1 3.6 0l7.5 7.5a2.5 2.5 0 0 1 0 3.6l-7.5 7.5a2.5 2.5 0 0 1-3.6 0l-7.5-7.5a2.5 2.5 0 0 1 0-3.6Z"
          />
          <path className="cool-diamond-dot-checkbox-mark" pathLength={1} d="M12 12h.01" />
        </svg>
      </span>
      {children}
    </label>
  )
}
