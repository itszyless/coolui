'use client'

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'

const css = `
.cool-spotlight-melt-tabs {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  padding: 0 4px;
  border-radius: 13px;
  background: #1c1c1f;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.07);
}
.cool-spotlight-melt-tabs button {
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
.cool-spotlight-melt-tabs button[aria-selected="true"] {
  color: #fff;
}
.cool-spotlight-melt-tabs button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: -5px;
  border-radius: 12px;
}
.cool-spotlight-melt-tabs-mark {
  position: absolute;
  inset: 0 auto 0 0;
  background: linear-gradient(color-mix(in srgb, var(--color) 38%, transparent), transparent 75%);
  border-top: 2px solid var(--color);
  clip-path: polygon(22% 0, 78% 0, 100% 100%, 0 100%);
  transition:
    left 0s 0.16s,
    width 0s 0.16s;
  pointer-events: none;
}
.cool-spotlight-melt-tabs-mark[data-turn="0"] {
  animation: cool-spotlight-melt-tabs-hop-a 0.32s;
}
.cool-spotlight-melt-tabs-mark[data-turn="1"] {
  animation: cool-spotlight-melt-tabs-hop-b 0.32s;
}
@keyframes cool-spotlight-melt-tabs-hop-a {
  50% {
    opacity: 0;
    scale: 0.8;
    filter: blur(5px);
  }
}
@keyframes cool-spotlight-melt-tabs-hop-b {
  50% {
    opacity: 0;
    scale: 0.8;
    filter: blur(5px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cool-spotlight-melt-tabs,
  .cool-spotlight-melt-tabs *,
  .cool-spotlight-melt-tabs::before,
  .cool-spotlight-melt-tabs::after,
  .cool-spotlight-melt-tabs *::before,
  .cool-spotlight-melt-tabs *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SpotlightMeltTabsProps {
  items: string[]
  /** The selected item. */
  value: string
  onChange: (value: string) => void
  label?: string
  color?: string
}

/** A lamp above the tab that melts and reforms. Arrow keys move between tabs. */
export function SpotlightMeltTabs({
  items,
  value,
  onChange,
  label = 'Tabs',
  color = '#a5b4fc',
}: SpotlightMeltTabsProps) {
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
      className="cool-spotlight-melt-tabs"
      style={{ '--color': color } as CSSProperties}
    >
      <style href="cool-spotlight-melt-tabs" precedence="medium">
        {css}
      </style>
      <span
        className="cool-spotlight-melt-tabs-mark"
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
