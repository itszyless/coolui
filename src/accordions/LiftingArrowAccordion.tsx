'use client'

import { useId, useState, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-lifting-arrow-accordion {
  width: 100%;
  max-width: 420px;
  color: #f4f4f5;
}
.cool-lifting-arrow-accordion-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.cool-lifting-arrow-accordion h3 {
  margin: 0;
  font: inherit;
}
.cool-lifting-arrow-accordion button {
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
.cool-lifting-arrow-accordion button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 2px;
  border-radius: 8px;
}
.cool-lifting-arrow-accordion svg {
  flex: none;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-lifting-arrow-accordion-fold {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-lifting-arrow-accordion-item[data-open] .cool-lifting-arrow-accordion-fold {
  grid-template-rows: 1fr;
}
.cool-lifting-arrow-accordion-fold > div {
  overflow: hidden;
}
.cool-lifting-arrow-accordion-fold p {
  margin: 0;
  padding-bottom: 16px;
  color: #a1a1aa;
  font-size: 14px;
  line-height: 1.55;
}
.cool-lifting-arrow-accordion-item {
  padding: 0 14px;
  border-radius: 14px;
  border-color: transparent;
  transition:
    background 0.4s,
    box-shadow 0.4s,
    margin 0.4s;
}
.cool-lifting-arrow-accordion-item[data-open] {
  margin: 8px -6px;
  background: #232328;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, 0.09),
    0 16px 30px -14px #000;
}
.cool-lifting-arrow-accordion svg {
  transition:
    rotate 0.45s cubic-bezier(0.3, 1.5, 0.5, 1),
    color 0.3s;
}
.cool-lifting-arrow-accordion-item[data-open] svg {
  rotate: 90deg;
  color: var(--color);
}
@media (prefers-reduced-motion: reduce) {
  .cool-lifting-arrow-accordion,
  .cool-lifting-arrow-accordion *,
  .cool-lifting-arrow-accordion::before,
  .cool-lifting-arrow-accordion::after,
  .cool-lifting-arrow-accordion *::before,
  .cool-lifting-arrow-accordion *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface LiftingArrowAccordionProps {
  items: { title: string; content: ReactNode }[]
  /** Index of the item that starts open. */
  defaultOpen?: number
  /** Set this to control it yourself. */
  open?: number
  onChange?: (open: number) => void
  color?: string
}

/** The open row lifts off the page while an arrow swings to point down. Closed answers are skipped by the keyboard and by screen readers. */
export function LiftingArrowAccordion({
  items,
  defaultOpen = -1,
  open,
  onChange,
  color = '#a5b4fc',
}: LiftingArrowAccordionProps) {
  const [own, setOwn] = useState(defaultOpen)
  const id = useId()
  const now = open ?? own
  const toggle = (i: number) => {
    const next = i === now ? -1 : i
    setOwn(next)
    onChange?.(next)
  }

  return (
    <div className="cool-lifting-arrow-accordion" style={{ '--color': color } as CSSProperties}>
      <style href="cool-lifting-arrow-accordion" precedence="medium">
        {css}
      </style>
      {items.map((item, i) => (
        <div key={i} className="cool-lifting-arrow-accordion-item" data-open={i === now || undefined}>
          <h3>
            <button
              type="button"
              aria-expanded={i === now}
              aria-controls={`${id}-${i}`}
              onClick={() => toggle(i)}
            >
              {item.title}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
          </h3>
          <div id={`${id}-${i}`} className="cool-lifting-arrow-accordion-fold" inert={i !== now}>
            <div>
              <p>{item.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
