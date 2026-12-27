'use client'

import { type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-swinging-plain-toast {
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
  transform-origin: 50% 0;
  animation: cool-swinging-plain-toast-in 0.7s cubic-bezier(0.3, 1.7, 0.5, 1) both;
}
.cool-swinging-plain-toast-icon {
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
.cool-swinging-plain-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-swinging-plain-toast b {
  display: block;
  font-weight: 500;
}
.cool-swinging-plain-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-swinging-plain-toast button {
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
.cool-swinging-plain-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-swinging-plain-toast-in {
  from {
    transform: perspective(500px) rotateX(-100deg);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cool-swinging-plain-toast,
  .cool-swinging-plain-toast *,
  .cool-swinging-plain-toast::before,
  .cool-swinging-plain-toast::after,
  .cool-swinging-plain-toast *::before,
  .cool-swinging-plain-toast *::after {
    animation: none !important;
  }
}
`

export interface SwingingPlainToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called by the close button. */
  onClose?: () => void
  color?: string
}

/** Swings down like a sign, then it waits to be dismissed. Announced politely to screen readers. */
export function SwingingPlainToast({
  title,
  text,
  icon = '✓',
  onClose,
  color = '#4ade80',
}: SwingingPlainToastProps) {
  return (
    <div role="status" className="cool-swinging-plain-toast" style={{ '--color': color } as CSSProperties}>
      <style href="cool-swinging-plain-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-swinging-plain-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-swinging-plain-toast-body">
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
