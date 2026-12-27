'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-rising-blur-button {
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
.cool-rising-blur-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-rising-blur-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-rising-blur-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
.cool-rising-blur-button::before {
  content: "";
  position: absolute;
  inset: 0 -10%;
  z-index: -1;
  background: var(--color);
  border-radius: 50% 50% 0 0;
  translate: 0 102%;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-rising-blur-button:is(:hover, :focus-visible, [data-active])::before {
  translate: 0 0;
  border-radius: 0;
}
.cool-rising-blur-button-label {
  display: grid;
}
.cool-rising-blur-button-label > span {
  grid-area: 1 / 1;
  transition:
    opacity 0.35s,
    filter 0.35s,
    scale 0.35s;
}
.cool-rising-blur-button-label > span + span,
.cool-rising-blur-button:is(:hover, :focus-visible, [data-active]) .cool-rising-blur-button-label > span {
  opacity: 0;
  filter: blur(6px);
  scale: 1.15;
}
.cool-rising-blur-button:is(:hover, :focus-visible, [data-active])
  .cool-rising-blur-button-label
  > span
  + span {
  opacity: 1;
  filter: none;
  scale: 1;
}
@media (prefers-reduced-motion: reduce) {
  .cool-rising-blur-button,
  .cool-rising-blur-button *,
  .cool-rising-blur-button::before,
  .cool-rising-blur-button::after,
  .cool-rising-blur-button *::before,
  .cool-rising-blur-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface RisingBlurButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Colour floods up from below while the label melts and reforms. Works on hover, on keyboard focus, or when you set `active`. */
export function RisingBlurButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: RisingBlurButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-rising-blur-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-rising-blur-button" precedence="medium">
        {css}
      </style>
      <span className="cool-rising-blur-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
