'use client'

import { useRef } from 'react'
import { useCanvas } from './useCanvas'
import { usePointer, wander } from './usePointer'

export type Pace = 'calm' | 'steady' | 'hurried'

export interface PaceReaderProps {
  /** Higher values reach `hurried` sooner. */
  sensitivity?: number
  /** Number of past positions to draw. */
  trail?: number
  color?: string
  running?: boolean
  onRead?: (reading: { pace: Pace; value: number }) => void
}

const TINT: Record<Pace, string> = { calm: '#5eead4', steady: '#fbbf24', hurried: '#fb7185' }

/** Reads how fast the pointer travels and names the pace. A plain heuristic, not a model. */
export function PaceReader({ sensitivity = 1, trail = 36, color = '#ffffff', running = true, onRead }: PaceReaderProps) {
  const past = useRef<{ x: number; y: number }[]>([])
  const value = useRef(0)
  const ref = useCanvas((ctx, w, h, t) => {
    const at = pointer.current ?? wander(w, h, t * (1.4 + Math.sin(t * 0.35)))
    const previous = past.current.at(-1) ?? at
    past.current = [...past.current, at].slice(-trail)
    const target = Math.min(1, (Math.hypot(at.x - previous.x, at.y - previous.y) / 14) * sensitivity)
    value.current += (target - value.current) * 0.08
    const pace: Pace = value.current < 0.2 ? 'calm' : value.current < 0.5 ? 'steady' : 'hurried'

    past.current.forEach((p, i) => {
      ctx.globalAlpha = (i / trail) * 0.6
      ctx.fillStyle = color
      ctx.fillRect(p.x - 1, p.y - 1, 2, 2)
    })
    ctx.globalAlpha = 0.8
    ctx.strokeStyle = color
    const box = 16
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      ctx.beginPath()
      ctx.moveTo(at.x + sx * box, at.y + sy * (box - 6))
      ctx.lineTo(at.x + sx * box, at.y + sy * box)
      ctx.lineTo(at.x + sx * (box - 6), at.y + sy * box)
      ctx.stroke()
    }
    const text = `${pace.toUpperCase()} ${value.current.toFixed(2)}`
    ctx.font = '600 10px ui-monospace, Menlo, monospace'
    const width = ctx.measureText(text).width + 24
    const left = Math.max(4, Math.min(w - width - 4, at.x + 24))
    const top = Math.max(4, at.y - 34)
    ctx.globalAlpha = 1
    ctx.fillStyle = color
    ctx.fillRect(left, top, width, 17)
    ctx.fillStyle = TINT[pace]
    ctx.fillRect(left + 6, top + 5, 7, 7)
    ctx.fillStyle = '#111'
    ctx.fillText(text, left + 18, top + 12)
    onRead?.({ pace, value: value.current })
  }, { running })
  const pointer = usePointer(ref)
  return <canvas ref={ref} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />
}
