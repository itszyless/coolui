'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-doors-blur-button {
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
.cool-doors-blur-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-doors-blur-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-doors-blur-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-doors-blur-button::before,
.cool-doors-blur-button::after {
  content: "";
  position: absolute;
  inset: 0 49.5% 0 0;
  z-index: -1;
  background: var(--color);
  translate: -101% 0;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-doors-blur-button::after {
  inset: 0 0 0 49.5%;
  translate: 101% 0;
}
.cool-doors-blur-button:is(:hover, :focus-visible, [data-active])::before,
.cool-doors-blur-button:is(:hover, :focus-visible, [data-active])::after {
  translate: 0 0;
}
.cool-doors-blur-button-label {
  display: grid;
}
.cool-doors-blur-button-label > span {
  grid-area: 1 / 1;
  transition:
    opacity 0.35s,
    filter 0.35s,
    scale 0.35s;
}
.cool-doors-blur-button-label > span + span,
.cool-doors-blur-button:is(:hover, :focus-visible, [data-active]) .cool-doors-blur-button-label > span {
  opacity: 0;
  filter: blur(6px);
  scale: 1.15;
}
.cool-doors-blur-button:is(:hover, :focus-visible, [data-active])
  .cool-doors-blur-button-label
  > span
  + span {
  opacity: 1;
  filter: none;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-doors-blur-button,
  .cool-doors-blur-button *,
  .cool-doors-blur-button::before,
  .cool-doors-blur-button::after,
  .cool-doors-blur-button *::before,
  .cool-doors-blur-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface DoorsBlurButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Two doors slide shut while the label melts and reforms. Works on hover, on keyboard focus, or when you set `active`. */
export function DoorsBlurButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: DoorsBlurButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-doors-blur-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-doors-blur-button" precedence="medium">
        {css}
      </style>
      <span className="cool-doors-blur-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
