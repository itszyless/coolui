'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-flower-ripple-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-flower-ripple-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-flower-ripple-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-flower-ripple-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-flower-ripple-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-flower-ripple-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-flower-ripple-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-flower-ripple-checkbox:has(:checked) .cool-flower-ripple-checkbox-box {
  stroke: var(--color);
  fill: var(--color);
}
.cool-flower-ripple-checkbox-mark {
  opacity: 0;
  transition: opacity 0.2s;
}
.cool-flower-ripple-checkbox:has(:checked) .cool-flower-ripple-checkbox-mark {
  opacity: 1;
}
.cool-flower-ripple-checkbox::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  box-shadow: 0 0 0 0 var(--color);
  opacity: 0;
}
.cool-flower-ripple-checkbox:has(:checked)::after {
  animation: cool-flower-ripple-checkbox-ring 0.6s ease-out;
}
@keyframes cool-flower-ripple-checkbox-ring {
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
  .cool-flower-ripple-checkbox,
  .cool-flower-ripple-checkbox *,
  .cool-flower-ripple-checkbox::before,
  .cool-flower-ripple-checkbox::after,
  .cool-flower-ripple-checkbox *::before,
  .cool-flower-ripple-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface FlowerRippleCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** A ring of colour rushes out on a scalloped box. The input underneath is native, so forms and labels work as usual. */
export function FlowerRippleCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#111113',
  ...props
}: FlowerRippleCheckboxProps) {
  return (
    <label className="cool-flower-ripple-checkbox-row">
      <style href="cool-flower-ripple-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-flower-ripple-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-flower-ripple-checkbox-box"
            d="M12 2.5a3.6 3.6 0 0 1 3.3 2.1 3.6 3.6 0 0 1 4.1 4.1 3.6 3.6 0 0 1 0 6.6 3.6 3.6 0 0 1-4.1 4.1 3.6 3.6 0 0 1-6.6 0 3.6 3.6 0 0 1-4.1-4.1 3.6 3.6 0 0 1 0-6.6 3.6 3.6 0 0 1 4.1-4.1A3.6 3.6 0 0 1 12 2.5Z"
          />
          <path className="cool-flower-ripple-checkbox-mark" pathLength={1} d="M7 12.5l3.4 3.5L17 8.5" />
        </svg>
      </span>
      {children}
    </label>
  )
}
