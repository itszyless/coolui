'use client'

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'

const css = `
.cool-dot-stretch-tabs {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  padding: 0 4px;
  border-radius: 13px;
  background: #1c1c1f;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-dot-stretch-tabs button {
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
.cool-dot-stretch-tabs button[aria-selected="true"] {
  color: #fff;
}
.cool-dot-stretch-tabs button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: -5px;
  border-radius: 12px;
}
.cool-dot-stretch-tabs-mark {
  position: absolute;
  bottom: 2px;
  height: 5px;
  background: radial-gradient(circle, var(--color) 2.5px, transparent 3px);
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  .cool-dot-stretch-tabs,
  .cool-dot-stretch-tabs *,
  .cool-dot-stretch-tabs::before,
  .cool-dot-stretch-tabs::after,
  .cool-dot-stretch-tabs *::before,
  .cool-dot-stretch-tabs *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface DotStretchTabsProps {
  items: string[]
  /** The selected item. */
  value: string
  onChange: (value: string) => void
  label?: string
  color?: string
}

/** A dot below the tab that stretches, then lets go. Arrow keys move between tabs. */
export function DotStretchTabs({
  items,
  value,
  onChange,
  label = 'Tabs',
  color = '#a5b4fc',
}: DotStretchTabsProps) {
  const box = useRef<HTMLDivElement>(null)
  const [mark, setMark] = useState({ left: 0, width: 0, forward: true })
  useEffect(() => {
    const el = box.current!
    const measure = () => {
      const on = el.querySelector<HTMLElement>('[aria-selected=true]')
      if (on)
        setMark((was) =>
          was.left === on.offsetLeft && was.width === on.offsetWidth
            ? was
            : { left: on.offsetLeft, width: on.offsetWidth, forward: on.offsetLeft >= was.left },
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
      className="cool-dot-stretch-tabs"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-dot-stretch-tabs" precedence="medium">
        {css}
      </style>
      <span
        className="cool-dot-stretch-tabs-mark"
        aria-hidden="true"
        style={{
          left: mark.left,
          width: mark.width,
          transition: mark.forward
            ? 'width .18s ease-out, left .3s .12s ease-out'
            : 'left .18s ease-out, width .3s .12s ease-out',
        }}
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
