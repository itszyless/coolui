'use client'

import { useId, useState, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-marked-chevron-accordion {
  width: 100%;
  max-width: 420px;
  color: #f4f4f5;
}
.cool-marked-chevron-accordion-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.cool-marked-chevron-accordion h3 {
  margin: 0;
  font: inherit;
}
.cool-marked-chevron-accordion button {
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
.cool-marked-chevron-accordion button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 2px;
  border-radius: 8px;
}
.cool-marked-chevron-accordion svg {
  flex: none;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-marked-chevron-accordion-fold {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-marked-chevron-accordion-item[data-open] .cool-marked-chevron-accordion-fold {
  grid-template-rows: 1fr;
}
.cool-marked-chevron-accordion-fold > div {
  overflow: hidden;
}
.cool-marked-chevron-accordion-fold p {
  margin: 0;
  padding-bottom: 16px;
  color: #a1a1aa;
  font-size: 14px;
  line-height: 1.55;
}
.cool-marked-chevron-accordion-item {
  position: relative;
  transition: padding 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-marked-chevron-accordion-item::before {
  content: "";
  position: absolute;
  left: 0;
  top: 14px;
  bottom: 14px;
  width: 3px;
  border-radius: 3px;
  background: var(--color);
  scale: 1 0;
  transition: scale 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-marked-chevron-accordion-item[data-open] {
  padding-left: 16px;
}
.cool-marked-chevron-accordion-item[data-open]::before {
  scale: 1 1;
}
.cool-marked-chevron-accordion svg {
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-marked-chevron-accordion-item[data-open] svg {
  transform: rotateX(180deg);
}
@media (prefers-reduced-motion: reduce) {
  .cool-marked-chevron-accordion,
  .cool-marked-chevron-accordion *,
  .cool-marked-chevron-accordion::before,
  .cool-marked-chevron-accordion::after,
  .cool-marked-chevron-accordion *::before,
  .cool-marked-chevron-accordion *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface MarkedChevronAccordionProps {
  items: { title: string; content: ReactNode }[]
  /** Index of the item that starts open. */
  defaultOpen?: number
  /** Set this to control it yourself. */
  open?: number
  onChange?: (open: number) => void
  color?: string
}

/** A coloured rule marks the open row while a chevron flips. Closed answers are skipped by the keyboard and by screen readers. */
export function MarkedChevronAccordion({
  items,
  defaultOpen = -1,
  open,
  onChange,
  color = '#a5b4fc',
}: MarkedChevronAccordionProps) {
  const [own, setOwn] = useState(defaultOpen)
  const id = useId()
  const now = open ?? own
  const toggle = (i: number) => {
    const next = i === now ? -1 : i
    setOwn(next)
    onChange?.(next)
  }

  return (
    <div className="cool-marked-chevron-accordion" style={{ '--color': color } as CSSProperties}>
      <style href="cool-marked-chevron-accordion" precedence="medium">
        {css}
      </style>
      {items.map((item, i) => (
        <div key={i} className="cool-marked-chevron-accordion-item" data-open={i === now || undefined}>
          <h3>
            <button
              type="button"
              aria-expanded={i === now}
              aria-controls={`${id}-${i}`}
              onClick={() => toggle(i)}
            >
              {item.title}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          </h3>
          <div id={`${id}-${i}`} className="cool-marked-chevron-accordion-fold" inert={i !== now}>
            <div>
              <p>{item.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
