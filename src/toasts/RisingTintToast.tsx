'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-rising-tint-toast {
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
  animation: cool-rising-tint-toast-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-rising-tint-toast-icon {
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
.cool-rising-tint-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-rising-tint-toast b {
  display: block;
  font-weight: 500;
}
.cool-rising-tint-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-rising-tint-toast button {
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
.cool-rising-tint-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-rising-tint-toast-in {
  from {
    translate: 0 60px;
    opacity: 0;
  }
}
.cool-rising-tint-toast::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: color-mix(in srgb, var(--color) 24%, transparent);
  transform-origin: 0 50%;
  animation: cool-rising-tint-toast-time var(--time) linear both;
}
@keyframes cool-rising-tint-toast-time {
  to {
    scale: 0 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-rising-tint-toast,
  .cool-rising-tint-toast *,
  .cool-rising-tint-toast::before,
  .cool-rising-tint-toast::after,
  .cool-rising-tint-toast *::before,
  .cool-rising-tint-toast *::after {
    animation: none !important;
  }
}
`

export interface RisingTintToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called when the time is up or the close button is pressed. */
  onClose?: () => void
  /** Seconds it stays. */
  duration?: number
  color?: string
}

/** Rises from below, then its colour drains out. Announced politely to screen readers. */
export function RisingTintToast({
  title,
  text,
  icon = '✓',
  onClose,
  duration = 5,
  color = '#4ade80',
}: RisingTintToastProps) {
  const close = useRef(onClose)
  useEffect(() => {
    close.current = onClose
  })
  useEffect(() => {
    const timer = setTimeout(() => close.current?.(), duration * 1000)
    return () => clearTimeout(timer)
  }, [duration])

  return (
    <div
      role="status"
      className="cool-rising-tint-toast"
      style={{ '--color': color, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-rising-tint-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-rising-tint-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-rising-tint-toast-body">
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
