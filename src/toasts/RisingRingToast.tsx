'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-rising-ring-toast {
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
  animation: cool-rising-ring-toast-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-rising-ring-toast-icon {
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
.cool-rising-ring-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-rising-ring-toast b {
  display: block;
  font-weight: 500;
}
.cool-rising-ring-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-rising-ring-toast button {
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
.cool-rising-ring-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-rising-ring-toast-in {
  from {
    translate: 0 60px;
    opacity: 0;
  }
}
@property --cool-rising-ring-toast-left {
  syntax: "<angle>";
  inherits: false;
  initial-value: 360deg;
}
.cool-rising-ring-toast-icon::after {
  content: "";
  position: absolute;
  inset: -4px;
  padding: 2px;
  border-radius: 50%;
  background: conic-gradient(var(--color) var(--cool-rising-ring-toast-left), rgba(255, 255, 255, 0.12) 0);
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
  animation: cool-rising-ring-toast-time var(--time) linear both;
}
@keyframes cool-rising-ring-toast-time {
  to {
    --cool-rising-ring-toast-left: 0deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-rising-ring-toast,
  .cool-rising-ring-toast *,
  .cool-rising-ring-toast::before,
  .cool-rising-ring-toast::after,
  .cool-rising-ring-toast *::before,
  .cool-rising-ring-toast *::after {
    animation: none !important;
  }
}
`

export interface RisingRingToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called when the time is up or the close button is pressed. */
  onClose?: () => void
  /** Seconds it stays. */
  duration?: number
  color?: string
}

/** Rises from below, then a ring closes around its icon. Announced politely to screen readers. */
export function RisingRingToast({
  title,
  text,
  icon = '✓',
  onClose,
  duration = 5,
  color = '#4ade80',
}: RisingRingToastProps) {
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
      className="cool-rising-ring-toast"
      style={{ '--color': color, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-rising-ring-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-rising-ring-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-rising-ring-toast-body">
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
