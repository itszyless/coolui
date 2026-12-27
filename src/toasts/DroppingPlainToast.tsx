'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-dropping-plain-toast {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 14px;
  width: 290px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 14px 16px;
  border-radius: 16px;
  background: #1c1c20;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.1),
    0 18px 40px -16px #000;
  color: #f4f4f5;
  font-size: 14px;
  transform-origin: 50% 50%;
  animation: cool-dropping-plain-toast-in 0.9s
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
.cool-dropping-plain-toast-icon {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--color) 20%, transparent);
  color: var(--color);
}
.cool-dropping-plain-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-dropping-plain-toast b {
  display: block;
  font-weight: 500;
}
.cool-dropping-plain-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-dropping-plain-toast button {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: #a1a1aa;
  font-size: 17px;
  line-height: 1;
  cursor: pointer;
}
.cool-dropping-plain-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-dropping-plain-toast-in {
  from {
    translate: 0 -90px;
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-dropping-plain-toast,
  .cool-dropping-plain-toast *,
  .cool-dropping-plain-toast::before,
  .cool-dropping-plain-toast::after,
  .cool-dropping-plain-toast *::before,
  .cool-dropping-plain-toast *::after {
    animation: none !important;
  }
}
`

export interface DroppingPlainToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called by the close button. */
  onClose?: () => void
  color?: string
}

/** Drops in and bounces, then it waits to be dismissed. Announced politely to screen readers. */
export function DroppingPlainToast({
  title,
  text,
  icon = '✓',
  onClose,
  color = '#4ade80',
}: DroppingPlainToastProps) {
  return (
    <div role="status" className="cool-dropping-plain-toast" style={{ '--color': color } as CSSProperties}>
      <style href="cool-dropping-plain-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-dropping-plain-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-dropping-plain-toast-body">
        <b>{title}</b>
        {text && <small>{text}</small>}
      </div>
      {onClose && (
        <button type="button" aria-label="Dismiss" onClick={onClose}>
          ×
        </button>
      )}
    </div>
  )
}
