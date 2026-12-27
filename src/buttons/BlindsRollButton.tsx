'use client'

import { type ButtonHTMLAttributes, type CSSProperties } from 'react'

const css = `
.cool-blinds-roll-button {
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
.cool-blinds-roll-button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 3px;
}
.cool-blinds-roll-button:disabled {
  opacity: 0.5;
  pointer-events: none;
}
.cool-blinds-roll-button:is(:hover, :focus-visible, [data-active]) {
  color: var(--ink);
}
@property --cool-blinds-roll-button-slat {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 0%;
}
.cool-blinds-roll-button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: repeating-linear-gradient(
    90deg,
    var(--color) 0 var(--cool-blinds-roll-button-slat),
    transparent var(--cool-blinds-roll-button-slat) 12.5%
  );
  transition: --cool-blinds-roll-button-slat 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.cool-blinds-roll-button:is(:hover, :focus-visible, [data-active])::before {
  --cool-blinds-roll-button-slat: 12.6%;
}
.cool-blinds-roll-button-label {
  display: grid;
  overflow: hidden;
}
.cool-blinds-roll-button-label > span {
  grid-area: 1 / 1;
  transition: all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-blinds-roll-button-label > span + span {
  translate: 0 120%;
}
.cool-blinds-roll-button:is(:hover, :focus-visible, [data-active]) .cool-blinds-roll-button-label > span {
  translate: 0 -120%;
}
.cool-blinds-roll-button:is(:hover, :focus-visible, [data-active])
  .cool-blinds-roll-button-label
  > span
  + span {
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .cool-blinds-roll-button,
  .cool-blinds-roll-button *,
  .cool-blinds-roll-button::before,
  .cool-blinds-roll-button::after,
  .cool-blinds-roll-button *::before,
  .cool-blinds-roll-button *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface BlindsRollButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Holds the hovered look, for touch screens or selected states. */
  active?: boolean
  /** The fill that arrives. */
  color?: string
  /** Label colour on top of the fill. */
  ink?: string
}

/** Slats turn until they meet while the label rolls over. Works on hover, on keyboard focus, or when you set `active`. */
export function BlindsRollButton({
  children,
  className,
  style,
  active,
  color = '#ffffff',
  ink = '#111113',
  ...props
}: BlindsRollButtonProps) {
  return (
    <button
      type="button"
      {...props}
      data-active={active || undefined}
      className={`cool-blinds-roll-button ${className ?? ''}`}
      style={{ '--color': color, '--ink': ink, ...style } as CSSProperties}
    >
      <style href="cool-blinds-roll-button" precedence="medium">
        {css}
      </style>
      <span className="cool-blinds-roll-button-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </button>
  )
}
