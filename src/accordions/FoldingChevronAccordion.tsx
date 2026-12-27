'use client'

import { useId, useState, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-folding-chevron-accordion {
  width: 100%;
  max-width: 420px;
  color: #f4f4f5;
}
.cool-folding-chevron-accordion-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.cool-folding-chevron-accordion h3 {
  margin: 0;
  font: inherit;
}
.cool-folding-chevron-accordion button {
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
.cool-folding-chevron-accordion button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 2px;
  border-radius: 8px;
}
.cool-folding-chevron-accordion svg {
  flex: none;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-folding-chevron-accordion-fold {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-folding-chevron-accordion-item[data-open] .cool-folding-chevron-accordion-fold {
  grid-template-rows: 1fr;
}
.cool-folding-chevron-accordion-fold > div {
  overflow: hidden;
}
.cool-folding-chevron-accordion-fold p {
  margin: 0;
  padding-bottom: 16px;
  color: #a1a1aa;
  font-size: 14px;
  line-height: 1.55;
}
.cool-folding-chevron-accordion-fold {
  perspective: 600px;
}
.cool-folding-chevron-accordion-fold p {
  transform: rotateX(-80deg);
  transform-origin: 50% 0;
  opacity: 0;
  transition:
    transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 0.4s;
}
.cool-folding-chevron-accordion-item[data-open] p {
  transform: none;
  opacity: 1;
}
.cool-folding-chevron-accordion svg {
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-folding-chevron-accordion-item[data-open] svg {
  transform: rotateX(180deg);
}
@media (prefers-reduced-motion: reduce) {
  .cool-folding-chevron-accordion,
  .cool-folding-chevron-accordion *,
  .cool-folding-chevron-accordion::before,
  .cool-folding-chevron-accordion::after,
  .cool-folding-chevron-accordion *::before,
  .cool-folding-chevron-accordion *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface FoldingChevronAccordionProps {
  items: { title: string; content: ReactNode }[]
  /** Index of the item that starts open. */
  defaultOpen?: number
  /** Set this to control it yourself. */
  open?: number
  onChange?: (open: number) => void
  color?: string
}

/** Answers unfold like a map while a chevron flips. Closed answers are skipped by the keyboard and by screen readers. */
export function FoldingChevronAccordion({
  items,
  defaultOpen = -1,
  open,
  onChange,
  color = '#a5b4fc',
}: FoldingChevronAccordionProps) {
  const [own, setOwn] = useState(defaultOpen)
  const id = useId()
  const now = open ?? own
  const toggle = (i: number) => {
    const next = i === now ? -1 : i
    setOwn(next)
    onChange?.(next)
  }

  return (
    <div className="cool-folding-chevron-accordion" style={{ '--color': color } as CSSProperties}>
      <style href="cool-folding-chevron-accordion" precedence="medium">
        {css}
      </style>
      {items.map((item, i) => (
        <div key={i} className="cool-folding-chevron-accordion-item" data-open={i === now || undefined}>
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
          <div id={`${id}-${i}`} className="cool-folding-chevron-accordion-fold" inert={i !== now}>
            <div>
              <p>{item.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
