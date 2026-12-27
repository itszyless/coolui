'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-dropping-bar-toast {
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
  animation: cool-dropping-bar-toast-in 0.9s
    linear(0, 0.06 9%, 0.25 18%, 1 36%, 0.81 46%, 0.75 54%, 0.81 62%, 1 73%, 0.95 82%, 1) both;
}
.cool-dropping-bar-toast-icon {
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
.cool-dropping-bar-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-dropping-bar-toast b {
  display: block;
  font-weight: 500;
}
.cool-dropping-bar-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-dropping-bar-toast button {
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
.cool-dropping-bar-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-dropping-bar-toast-in {
  from {
    translate: 0 -90px;
    opacity: 0;
  }
}
.cool-dropping-bar-toast::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 2.5px;
  background: var(--color);
  transform-origin: 0 50%;
  animation: cool-dropping-bar-toast-time var(--time) linear both;
}
@keyframes cool-dropping-bar-toast-time {
  to {
    scale: 0 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-dropping-bar-toast,
  .cool-dropping-bar-toast *,
  .cool-dropping-bar-toast::before,
  .cool-dropping-bar-toast::after,
  .cool-dropping-bar-toast *::before,
  .cool-dropping-bar-toast *::after {
    animation: none !important;
  }
}
`

export interface DroppingBarToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called when the time is up or the close button is pressed. */
  onClose?: () => void
  /** Seconds it stays. */
  duration?: number
  color?: string
}

/** Drops in and bounces, then a bar runs down below it. Announced politely to screen readers. */
export function DroppingBarToast({
  title,
  text,
  icon = '✓',
  onClose,
  duration = 5,
  color = '#4ade80',
}: DroppingBarToastProps) {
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
      className="cool-dropping-bar-toast"
      style={{ '--color': color, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-dropping-bar-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-dropping-bar-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-dropping-bar-toast-body">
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
