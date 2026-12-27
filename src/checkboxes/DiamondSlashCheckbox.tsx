'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-diamond-slash-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-diamond-slash-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-diamond-slash-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-diamond-slash-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-diamond-slash-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-diamond-slash-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-diamond-slash-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-diamond-slash-checkbox:has(:checked) .cool-diamond-slash-checkbox-box {
  stroke: var(--color);
}
.cool-diamond-slash-checkbox-mark {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.3s ease-out;
}
.cool-diamond-slash-checkbox:has(:checked) .cool-diamond-slash-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-diamond-slash-checkbox,
  .cool-diamond-slash-checkbox *,
  .cool-diamond-slash-checkbox::before,
  .cool-diamond-slash-checkbox::after,
  .cool-diamond-slash-checkbox *::before,
  .cool-diamond-slash-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface DiamondSlashCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** One diagonal cuts through on a box on its corner. The input underneath is native, so forms and labels work as usual. */
export function DiamondSlashCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: DiamondSlashCheckboxProps) {
  return (
    <label className="cool-diamond-slash-checkbox-row">
      <style href="cool-diamond-slash-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-diamond-slash-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-diamond-slash-checkbox-box"
            d="M10.2 2.7a2.5 2.5 0 0 1 3.6 0l7.5 7.5a2.5 2.5 0 0 1 0 3.6l-7.5 7.5a2.5 2.5 0 0 1-3.6 0l-7.5-7.5a2.5 2.5 0 0 1 0-3.6Z"
          />
          <path className="cool-diamond-slash-checkbox-mark" pathLength={1} d="M7 17 17 7" />
        </svg>
      </span>
      {children}
    </label>
  )
}
