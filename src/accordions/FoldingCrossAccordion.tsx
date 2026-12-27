'use client'

import { useId, useState, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-folding-cross-accordion {
  width: 100%;
  max-width: 420px;
  color: #f4f4f5;
}
.cool-folding-cross-accordion-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.cool-folding-cross-accordion h3 {
  margin: 0;
  font: inherit;
}
.cool-folding-cross-accordion button {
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
.cool-folding-cross-accordion button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 2px;
  border-radius: 8px;
}
.cool-folding-cross-accordion svg {
  flex: none;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-folding-cross-accordion-fold {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-folding-cross-accordion-item[data-open] .cool-folding-cross-accordion-fold {
  grid-template-rows: 1fr;
}
.cool-folding-cross-accordion-fold > div {
  overflow: hidden;
}
.cool-folding-cross-accordion-fold p {
  margin: 0;
  padding-bottom: 16px;
  color: #a1a1aa;
  font-size: 14px;
  line-height: 1.55;
}
.cool-folding-cross-accordion-fold {
  perspective: 600px;
}
.cool-folding-cross-accordion-fold p {
  transform: rotateX(-80deg);
  transform-origin: 50% 0;
  opacity: 0;
  transition:
    transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 0.4s;
}
.cool-folding-cross-accordion-item[data-open] p {
  transform: none;
  opacity: 1;
}
.cool-folding-cross-accordion svg {
  transition: rotate 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.cool-folding-cross-accordion-item[data-open] svg {
  rotate: 135deg;
}
@media (prefers-reduced-motion: reduce) {
  .cool-folding-cross-accordion,
  .cool-folding-cross-accordion *,
  .cool-folding-cross-accordion::before,
  .cool-folding-cross-accordion::after,
  .cool-folding-cross-accordion *::before,
  .cool-folding-cross-accordion *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface FoldingCrossAccordionProps {
  items: { title: string; content: ReactNode }[]
  /** Index of the item that starts open. */
  defaultOpen?: number
  /** Set this to control it yourself. */
  open?: number
  onChange?: (open: number) => void
  color?: string
}

/** Answers unfold like a map while a plus spins into a cross. Closed answers are skipped by the keyboard and by screen readers. */
export function FoldingCrossAccordion({
  items,
  defaultOpen = -1,
  open,
  onChange,
  color = '#a5b4fc',
}: FoldingCrossAccordionProps) {
  const [own, setOwn] = useState(defaultOpen)
  const id = useId()
  const now = open ?? own
  const toggle = (i: number) => {
    const next = i === now ? -1 : i
    setOwn(next)
    onChange?.(next)
  }

  return (
    <div className="cool-folding-cross-accordion" style={{ '--color': color } as CSSProperties}>
      <style href="cool-folding-cross-accordion" precedence="medium">
        {css}
      </style>
      {items.map((item, i) => (
        <div key={i} className="cool-folding-cross-accordion-item" data-open={i === now || undefined}>
          <h3>
            <button
              type="button"
              aria-expanded={i === now}
              aria-controls={`${id}-${i}`}
              onClick={() => toggle(i)}
            >
              {item.title}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M8 3v10" />
              </svg>
            </button>
          </h3>
          <div id={`${id}-${i}`} className="cool-folding-cross-accordion-fold" inert={i !== now}>
            <div>
              <p>{item.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
