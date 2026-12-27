'use client'

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'

const css = `
.cool-glow-slide-tabs {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  padding: 0 4px;
  border-radius: 13px;
  background: #1c1c1f;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-glow-slide-tabs button {
  position: relative;
  z-index: 1;
  height: 42px;
  padding: 0 16px;
  border: 0;
  background: none;
  color: #a1a1aa;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.3s;
}
.cool-glow-slide-tabs button[aria-selected="true"] {
  color: #fff;
}
.cool-glow-slide-tabs button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: -5px;
  border-radius: 12px;
}
.cool-glow-slide-tabs-mark {
  position: absolute;
  inset: 4px auto 4px 0;
  border-radius: 9px;
  background: color-mix(in srgb, var(--color) 25%, transparent);
  box-shadow: 0 0 24px -2px var(--color);
  transition:
    left 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    width 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  .cool-glow-slide-tabs,
  .cool-glow-slide-tabs *,
  .cool-glow-slide-tabs::before,
  .cool-glow-slide-tabs::after,
  .cool-glow-slide-tabs *::before,
  .cool-glow-slide-tabs *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface GlowSlideTabsProps {
  items: string[]
  /** The selected item. */
  value: string
  onChange: (value: string) => void
  label?: string
  color?: string
}

/** A pool of light that slides across. Arrow keys move between tabs. */
export function GlowSlideTabs({
  items,
  value,
  onChange,
  label = 'Tabs',
  color = '#a5b4fc',
}: GlowSlideTabsProps) {
  const box = useRef<HTMLDivElement>(null)
  const [mark, setMark] = useState({ left: 0, width: 0 })
  useEffect(() => {
    const el = box.current!
    const measure = () => {
      const on = el.querySelector<HTMLElement>('[aria-selected=true]')
      if (on)
        setMark((was) =>
          was.left === on.offsetLeft && was.width === on.offsetWidth
            ? was
            : { left: on.offsetLeft, width: on.offsetWidth },
        )
    }
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [value])
  const keys = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const at = (items.indexOf(value) + step + items.length) % items.length
    onChange(items[at])
    box.current!.querySelectorAll('button')[at].focus()
  }

  return (
    <div
      ref={box}
      role="tablist"
      aria-label={label}
      onKeyDown={keys}
      className="cool-glow-slide-tabs"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-glow-slide-tabs" precedence="medium">
        {css}
      </style>
      <span
        className="cool-glow-slide-tabs-mark"
        aria-hidden="true"
        style={{ left: mark.left, width: mark.width }}
      />
      {items.map((item) => (
        <button
          key={item}
          type="button"
          role="tab"
          aria-selected={item === value}
          tabIndex={item === value ? 0 : -1}
          onClick={() => onChange(item)}
        >
          {item}
        </button>
      ))}
    </div>
  )
}
