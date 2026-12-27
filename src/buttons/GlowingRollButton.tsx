'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-glowing-roll-button {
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
.cool-glowing-roll-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-glowing-roll-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-glowing-roll-button {
  overflow: visible;
  background: #17171a;
}
.cool-glowing-roll-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  box-shadow:
    0 0 0 1px var(--color),
    0 0 26px 2px color-mix(in srgb, var(--color) 65%, transparent);
  opacity: 0;
  scale: 0.9;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-glowing-roll-button:is(:hover, :focus-visible, [data-active])::before {
  opacity: 1;
  scale: 1;
}
.cool-glowing-roll-button-label {
  display: grid;
  overflow: hidden;
}
.cool-glowing-roll-button-label > span {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-glowing-roll-button-label > span + span {
  translate: 0 120%;
}
.cool-glowing-roll-button:is(:hover, :focus-visible, [data-active]) .cool-glowing-roll-button-label > span {
  translate: 0 -120%;
}
.cool-glowing-roll-button:is(:hover, :focus-visible, [data-active])
  .cool-glowing-roll-button-label
  > span
  + span {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-glowing-roll-button,
  .cool-glowing-roll-button *,
  .cool-glowing-roll-button::before,
  .cool-glowing-roll-button::after,
  .cool-glowing-roll-button *::before,
  .cool-glowing-roll-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface GlowingRollButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The effect. */
  color?: string
}

/** Light leaks out around it while the label rolls over. Works on hover, on keyboard focus, or when you set `active`. */
export function GlowingRollButton({
  children,
  className,
  style,
  active,
  color = '#a5b4fc',
  ...props
}: GlowingRollButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-glowing-roll-button ${className ?? ''}`}
      style={{ '--color': color, ...style } as CSSProperties}
    >
      <style href="cool-glowing-roll-button" precedence="medium">
        {css}
      </style>
      <span className="cool-glowing-roll-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
