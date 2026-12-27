'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-gliding-plain-toast {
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
  animation: cool-gliding-plain-toast-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-gliding-plain-toast-icon {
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
.cool-gliding-plain-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-gliding-plain-toast b {
  display: block;
  font-weight: 500;
}
.cool-gliding-plain-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-gliding-plain-toast button {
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
.cool-gliding-plain-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-gliding-plain-toast-in {
  from {
    translate: 110% 0;
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-gliding-plain-toast,
  .cool-gliding-plain-toast *,
  .cool-gliding-plain-toast::before,
  .cool-gliding-plain-toast::after,
  .cool-gliding-plain-toast *::before,
  .cool-gliding-plain-toast *::after {
    animation: none !important;
  }
}
`

export interface GlidingPlainToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called by the close button. */
  onClose?: () => void
  color?: string
}

/** Glides in from the side, then it waits to be dismissed. Announced politely to screen readers. */
export function GlidingPlainToast({
  title,
  text,
  icon = '✓',
  onClose,
  color = '#4ade80',
}: GlidingPlainToastProps) {
  return (
    <div role="status" className="cool-gliding-plain-toast" style={{ '--color': color } as CSSProperties}>
      <style href="cool-gliding-plain-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-gliding-plain-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-gliding-plain-toast-body">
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
