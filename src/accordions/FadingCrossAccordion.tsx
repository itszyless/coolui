'use client'

import { useId, useState, type CSSProperties, type ReactNode } from 'react'

const css = `
.cool-fading-cross-accordion {
  width: 100%;
  max-width: 420px;
  color: #f4f4f5;
}
.cool-fading-cross-accordion-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.cool-fading-cross-accordion h3 {
  margin: 0;
  font: inherit;
}
.cool-fading-cross-accordion button {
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
.cool-fading-cross-accordion button:focus-visible {
  outline: 2px solid var(--color);
  outline-offset: 2px;
  border-radius: 8px;
}
.cool-fading-cross-accordion svg {
  flex: none;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cool-fading-cross-accordion-fold {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cool-fading-cross-accordion-item[data-open] .cool-fading-cross-accordion-fold {
  grid-template-rows: 1fr;
}
.cool-fading-cross-accordion-fold > div {
  overflow: hidden;
}
.cool-fading-cross-accordion-fold p {
  margin: 0;
  padding-bottom: 16px;
  color: #a1a1aa;
  font-size: 14px;
  line-height: 1.55;
}
.cool-fading-cross-accordion-fold p {
  opacity: 0;
  filter: blur(6px);
  transition:
    opacity 0.4s,
    filter 0.4s;
}
.cool-fading-cross-accordion-item[data-open] p {
  opacity: 1;
  filter: none;
}
.cool-fading-cross-accordion svg {
  transition: rotate 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
}
.cool-fading-cross-accordion-item[data-open] svg {
  rotate: 135deg;
}
@media (prefers-reduced-motion: reduce) {
  .cool-fading-cross-accordion,
  .cool-fading-cross-accordion *,
  .cool-fading-cross-accordion::before,
  .cool-fading-cross-accordion::after,
  .cool-fading-cross-accordion *::before,
  .cool-fading-cross-accordion *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}
`

export interface FadingCrossAccordionProps {
  items: { title: string; content: ReactNode }[]
  /** Index of the item that starts open. */
  defaultOpen?: number
  /** Set this to control it yourself. */
  open?: number
  onChange?: (open: number) => void
  color?: string
}

/** Answers fade in from a blur while a plus spins into a cross. Closed answers are skipped by the keyboard and by screen readers. */
export function FadingCrossAccordion({
  items,
  defaultOpen = -1,
  open,
  onChange,
  color = '#a5b4fc',
}: FadingCrossAccordionProps) {
  const [own, setOwn] = useState(defaultOpen)
  const id = useId()
  const now = open ?? own
  const toggle = (i: number) => {
    const next = i === now ? -1 : i
    setOwn(next)
    onChange?.(next)
  }

  return (
    <div className="cool-fading-cross-accordion" style={{ '--color': color } as CSSProperties}>
      <style href="cool-fading-cross-accordion" precedence="medium">
        {css}
      </style>
      {items.map((item, i) => (
        <div key={i} className="cool-fading-cross-accordion-item" data-open={i === now || undefined}>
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
          <div id={`${id}-${i}`} className="cool-fading-cross-accordion-fold" inert={i !== now}>
            <div>
              <p>{item.content}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
