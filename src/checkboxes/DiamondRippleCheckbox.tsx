'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-diamond-ripple-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-diamond-ripple-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-diamond-ripple-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-diamond-ripple-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-diamond-ripple-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-diamond-ripple-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-diamond-ripple-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-diamond-ripple-checkbox:has(:checked) .cool-diamond-ripple-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-diamond-ripple-checkbox-mark {
  opacity: 0;
  transition: opacity 0.2s;
}
.cool-diamond-ripple-checkbox:has(:checked) .cool-diamond-ripple-checkbox-mark {
  opacity: 1;
}
.cool-diamond-ripple-checkbox::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  box-shadow: 0 0 0 0 var(--color);
  opacity: 0;
}
.cool-diamond-ripple-checkbox:has(:checked)::after {
  animation: cool-diamond-ripple-checkbox-ring 0.6s ease-out;
}
@keyframes cool-diamond-ripple-checkbox-ring {
  from {
    opacity: 0.7;
    box-shadow: 0 0 0 0 var(--color);
  }
  to {
    opacity: 0;
    box-shadow: 0 0 0 14px var(--color);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-diamond-ripple-checkbox,
  .cool-diamond-ripple-checkbox *,
  .cool-diamond-ripple-checkbox::before,
  .cool-diamond-ripple-checkbox::after,
  .cool-diamond-ripple-checkbox *::before,
  .cool-diamond-ripple-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface DiamondRippleCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A ring of colour rushes out on a box on its corner. The input underneath is native, so forms and labels work as usual. */
export function DiamondRippleCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: DiamondRippleCheckboxProps) {
  return (
    <label className="cool-diamond-ripple-checkbox-row">
      <style href="cool-diamond-ripple-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-diamond-ripple-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-diamond-ripple-checkbox-box"
            d="M10.2 2.7a2.5 2.5 0 0 1 3.6 0l7.5 7.5a2.5 2.5 0 0 1 0 3.6l-7.5 7.5a2.5 2.5 0 0 1-3.6 0l-7.5-7.5a2.5 2.5 0 0 1 0-3.6Z"
          />
          <path className="cool-diamond-ripple-checkbox-mark" pathLength={1} d="M7 12.5l3.4 3.5L17 8.5" />
        </svg>
      </span>
      {children}
    </label>
  )
}
