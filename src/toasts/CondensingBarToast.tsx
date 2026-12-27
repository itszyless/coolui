'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-condensing-bar-toast {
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
  animation: cool-condensing-bar-toast-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
.cool-condensing-bar-toast-icon {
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
.cool-condensing-bar-toast-body {
  flex: 1;
  min-width: 0;
}
.cool-condensing-bar-toast b {
  display: block;
  font-weight: 500;
}
.cool-condensing-bar-toast small {
  color: #a1a1aa;
  font-size: 13px;
}
.cool-condensing-bar-toast button {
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
.cool-condensing-bar-toast button:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
@keyframes cool-condensing-bar-toast-in {
  from {
    filter: blur(18px);
    scale: 1.2;
    opacity: 0;
  }
}
.cool-condensing-bar-toast::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  height: 2.5px;
  background: var(--color);
  transform-origin: 0 50%;
  animation: cool-condensing-bar-toast-time var(--time) linear both;
}
@keyframes cool-condensing-bar-toast-time {
  to {
    scale: 0 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-condensing-bar-toast,
  .cool-condensing-bar-toast *,
  .cool-condensing-bar-toast::before,
  .cool-condensing-bar-toast::after,
  .cool-condensing-bar-toast *::before,
  .cool-condensing-bar-toast *::after {
    animation: none !important;
  }
}
`

export interface CondensingBarToastProps {
  title: string
  text?: string
  icon?: ReactNode
  /** Called when the time is up or the close button is pressed. */
  onClose?: () => void
  /** Seconds it stays. */
  duration?: number
  color?: string
}

/** Condenses out of thin air, then a bar runs down below it. Announced politely to screen readers. */
export function CondensingBarToast({
  title,
  text,
  icon = '✓',
  onClose,
  duration = 5,
  color = '#4ade80',
}: CondensingBarToastProps) {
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
      className="cool-condensing-bar-toast"
      style={{ '--color': color, '--time': `${duration}s` } as CSSProperties}
    >
      <style href="cool-condensing-bar-toast" precedence="medium">
        {css}
      </style>
      <span className="cool-condensing-bar-toast-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="cool-condensing-bar-toast-body">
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
