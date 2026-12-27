'use client'

import { useRef } from 'react'
import { useCanvas } from './useCanvas'
import { usePointer, wander } from './usePointer'

export interface PullFieldProps {
  /** Distance between dots in px. */
  gap?: number
  /** Radius the pointer affects, in px. */
  reach?: number
  /** Negative pushes dots away, positive pulls them in. */
  pull?: number
  color?: string
  running?: boolean
}

/** A field of dots that leans toward the pointer. */
export function PullField({ gap = 14, reach = 90, pull = 0.5, color = '#ffffff', running = true }: PullFieldProps) {
  const eased = useRef<{ x: number; y: number } | null>(null)
  const ref = useCanvas((ctx, w, h, t) => {
    const goal = pointer.current ?? wander(w, h, t)
    const at = (eased.current ??= { ...goal })
    at.x += (goal.x - at.x) * 0.14
    at.y += (goal.y - at.y) * 0.14
    ctx.fillStyle = color
    for (let y = (h % gap) / 2; y <= h; y += gap) for (let x = (w % gap) / 2; x <= w; x += gap) {
      const dx = at.x - x
      const dy = at.y - y
      const near = Math.max(0, 1 - Math.hypot(dx, dy) / reach)
      const lean = near * near * pull
      ctx.globalAlpha = 0.1 + near * 0.85
      ctx.beginPath()
      ctx.arc(x + dx * lean, y + dy * lean, 0.8 + near * 1.3, 0, 7)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }, { running })
  const pointer = usePointer(ref)
  return <canvas ref={ref} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />
}
