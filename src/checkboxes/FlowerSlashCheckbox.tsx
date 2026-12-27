'use client'

import { type CSSProperties, type InputHTMLAttributes } from 'react'

const css = `
.cool-flower-slash-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.cool-flower-slash-checkbox {
  position: relative;
  display: block;
  flex: none;
}
.cool-flower-slash-checkbox input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cool-flower-slash-checkbox svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
  border-radius: 30%;
}
.cool-flower-slash-checkbox-box {
  fill: transparent;
  stroke: #71717a;
  stroke-width: 1.5;
  transition:
    fill 0.25s,
    stroke 0.25s;
}
.cool-flower-slash-checkbox-mark {
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-origin: 12px 12px;
}
.cool-flower-slash-checkbox input:focus-visible + svg {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-flower-slash-checkbox:has(:checked) .cool-flower-slash-checkbox-box {
  stroke: var(--color);
}
.cool-flower-slash-checkbox-mark {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.3s ease-out;
}
.cool-flower-slash-checkbox:has(:checked) .cool-flower-slash-checkbox-mark {
  stroke-dashoffset: 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-flower-slash-checkbox,
  .cool-flower-slash-checkbox *,
  .cool-flower-slash-checkbox::before,
  .cool-flower-slash-checkbox::after,
  .cool-flower-slash-checkbox *::before,
  .cool-flower-slash-checkbox *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface FlowerSlashCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type'
> {
  size?: number
  color?: string
  /** Colour of the mark. */
  ink?: string
}

/** One diagonal cuts through on a scalloped box. The input underneath is native, so forms and labels work as usual. */
export function FlowerSlashCheckbox({
  children,
  size = 24,
  color = '#a5b4fc',
  ink = '#a5b4fc',
  ...props
}: FlowerSlashCheckboxProps) {
  return (
    <label className="cool-flower-slash-checkbox-row">
      <style href="cool-flower-slash-checkbox" precedence="medium">
        {css}
      </style>
      <span
        className="cool-flower-slash-checkbox"
        style={{ width: size, height: size, '--color': color, '--ink': ink } as CSSProperties}
      >
        <input type="checkbox" {...props} />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            className="cool-flower-slash-checkbox-box"
            d="M12 2.5a3.6 3.6 0 0 1 3.3 2.1 3.6 3.6 0 0 1 4.1 4.1 3.6 3.6 0 0 1 0 6.6 3.6 3.6 0 0 1-4.1 4.1 3.6 3.6 0 0 1-6.6 0 3.6 3.6 0 0 1-4.1-4.1 3.6 3.6 0 0 1 0-6.6 3.6 3.6 0 0 1 4.1-4.1A3.6 3.6 0 0 1 12 2.5Z"
          />
          <path className="cool-flower-slash-checkbox-mark" pathLength={1} d="M7 17 17 7" />
        </svg>
      </span>
      {children}
    </label>
  )
}
