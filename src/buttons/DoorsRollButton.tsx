'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-doors-roll-button {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px;
  padding: 0 20px;
  border: 0;
  border-radius: 12px;
  background: #202024;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
  color: #f4f4f5;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.35s;
}
.cool-doors-roll-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-doors-roll-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-doors-roll-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-doors-roll-button::before,
.cool-doors-roll-button::after {
  content: "";
  position: absolute;
  inset: 0 49.5% 0 0;
  z-index: -1;
  background: var(--color);
  translate: -101% 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-doors-roll-button::after {
  inset: 0 0 0 49.5%;
  translate: 101% 0;
}
.cool-doors-roll-button:is(:hover, :focus-visible, [data-active])::before,
.cool-doors-roll-button:is(:hover, :focus-visible, [data-active])::after {
  translate: 0 0;
}
.cool-doors-roll-button-label {
  display: grid;
  overflow: hidden;
}
.cool-doors-roll-button-label > span {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-doors-roll-button-label > span + span {
  translate: 0 120%;
}
.cool-doors-roll-button:is(:hover, :focus-visible, [data-active]) .cool-doors-roll-button-label > span {
  translate: 0 -120%;
}
.cool-doors-roll-button:is(:hover, :focus-visible, [data-active])
  .cool-doors-roll-button-label
  > span
  + span {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-doors-roll-button,
  .cool-doors-roll-button *,
  .cool-doors-roll-button::before,
  .cool-doors-roll-button::after,
  .cool-doors-roll-button *::before,
  .cool-doors-roll-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface DoorsRollButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Two doors slide shut while the label rolls over. Works on hover, on keyboard focus, or when you set `active`. */
export function DoorsRollButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: DoorsRollButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-doors-roll-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-doors-roll-button" precedence="medium">
        {css}
      </style>
      <span className="cool-doors-roll-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
