'use client'

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'

const css = `
.cool-underline-hop-tabs {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  padding: 0 4px;
  border-radius: 13px;
  background: #1c1c1f;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-underline-hop-tabs button {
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
.cool-underline-hop-tabs button[aria-selected="true"] {
  color: #fff;
}
.cool-underline-hop-tabs button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: -5px;
  border-radius: 12px;
}
.cool-underline-hop-tabs-mark {
  position: absolute;
  bottom: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--color);
  transition:
    left 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
    width 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  pointer-events: none;
}
.cool-underline-hop-tabs-mark[data-turn="0"] {
  animation: cool-underline-hop-tabs-hop-a 0.4s;
}
.cool-underline-hop-tabs-mark[data-turn="1"] {
  animation: cool-underline-hop-tabs-hop-b 0.4s;
}
@keyframes cool-underline-hop-tabs-hop-a {
  45% {
    translate: 0 -9px;
  }
}
@keyframes cool-underline-hop-tabs-hop-b {
  45% {
    translate: 0 -9px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-underline-hop-tabs,
  .cool-underline-hop-tabs *,
  .cool-underline-hop-tabs::before,
  .cool-underline-hop-tabs::after,
  .cool-underline-hop-tabs *::before,
  .cool-underline-hop-tabs *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface UnderlineHopTabsProps {
  items: string[]
  /** The selected item. */
  value: string
  onChange: (value: string) => void
  label?: string
  color?: string
}

/** An underline that hops over. Arrow keys move between tabs. */
export function UnderlineHopTabs({
  items,
  value,
  onChange,
  label = 'Tabs',
  color = '#a5b4fc',
}: UnderlineHopTabsProps) {
  const box = useRef<HTMLDivElement>(null)
  const [mark, setMark] = useState({ left: 0, width: 0, turn: 0 })
  useEffect(() => {
    const el = box.current!
    const measure = () => {
      const on = el.querySelector<HTMLElement>('[aria-selected=true]')
      if (on)
        setMark((was) =>
          was.left === on.offsetLeft && was.width === on.offsetWidth
            ? was
            : { left: on.offsetLeft, width: on.offsetWidth, turn: 1 - was.turn },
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
      className="cool-underline-hop-tabs"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-underline-hop-tabs" precedence="medium">
        {css}
      </style>
      <span
        className="cool-underline-hop-tabs-mark"
        aria-hidden="true"
        data-turn={mark.turn}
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
