'use client'

import { useId, useState, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-sliding-dot-accordion {
  width: 100%;
  max-width: 420px;
  color: #f4f4f5;
}
.cool-sliding-dot-accordion-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.cool-sliding-dot-accordion h3 {
  margin: 0;
  font: inherit;
}
.cool-sliding-dot-accordion button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 14px 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 15px;
  text-align: left;
  cursor: pointer;
}
.cool-sliding-dot-accordion button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 2px;
  border-radius: 8px;
}
.cool-sliding-dot-accordion svg {
  flex: none;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-sliding-dot-accordion-fold {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-sliding-dot-accordion-item[data-open] .cool-sliding-dot-accordion-fold {
  grid-template-rows: 1fr;
}
.cool-sliding-dot-accordion-fold > div {
  overflow: hidden;
}
.cool-sliding-dot-accordion-fold p {
  margin: 0;
  padding-bottom: 16px;
  color: #a1a1aa;
  font-size: 14px;
  line-height: 1.55;
}

.cool-sliding-dot-accordion circle {
  fill: currentColor;
  transition:
    r 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
    fill 0.4s,
    stroke 0.4s;
}
.cool-sliding-dot-accordion-item[data-open] circle {
  r: 6px;
  fill: transparent;
  stroke: var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-sliding-dot-accordion,
  .cool-sliding-dot-accordion *,
  .cool-sliding-dot-accordion::before,
  .cool-sliding-dot-accordion::after,
  .cool-sliding-dot-accordion *::before,
  .cool-sliding-dot-accordion *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface SlidingDotAccordionProps {
  items: { title: string; content: ReactNode }[]
  /** Index of the item that starts open. */
  defaultOpen?: number
  /** Set this to control it yourself. */
  open?: number
  onChange?: (open: number) => void
  color?: string
}

/** Answers slide open while a dot swells into a ring. Closed answers are skipped by the keyboard and by screen readers. */
export function SlidingDotAccordion({
  items,
  defaultOpen = -1,
  open,
  onChange,
  color = '#a5b4fc',
}: SlidingDotAccordionProps) {
  const [own, setOwn] = useState(defaultOpen)
  const id = useId()
  const now = open ?? own
  const toggle = (i: number) => {
    const next = i === now ? -1 : i
    setOwn(next)
    onChange?.(next)
  }

  return (
    <div className="cool-sliding-dot-accordion" style={{ '--color': color } as CSSProperties}>
      <style href="cool-sliding-dot-accordion" precedence="medium">
        {css}
      </style>
      {items.map((item, i) => (
        <div key={i} className="cool-sliding-dot-accordion-item" data-open={i === now || undefined}>
          <h3>
            <button
              type="button"
              aria-expanded={i === now}
              aria-controls={`${id}-${i}`}
              onClick={() => toggle(i)}
            >
              {item.title}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="2.5" />
              </svg>
            </button>
          </h3>
          <div id={`${id}-${i}`} className="cool-sliding-dot-accordion-fold" inert={i !== now}>
            <div>
              <p>{item.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
