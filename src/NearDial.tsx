'use client'

import { useRef } from 'react'
import { useCanvas } from './useCanvas'
import { usePointer, wander } from './usePointer'

export interface NearDialProps {
  ticks?: number
  /** Distance in px that counts as fully away. */
  reach?: number
  color?: string
  accent?: string
  running?: boolean
  /** Called with the bearing in degrees and closeness from 0 to 1. */
  onRead?: (reading: { bearing: number; closeness: number }) => void
}

/** A dial that points at the pointer and says how close it is. */
export function NearDial({ ticks = 48, reach = 180, color = '#ffffff', accent = '#7db4ff', running = true, onRead }: NearDialProps) {
  const eased = useRef<{ x: number; y: number } | null>(null)
  const ref = useCanvas((ctx, w, h, t) => {
    const goal = pointer.current ?? wander(w, h, t)
    const at = (eased.current ??= { ...goal })
    at.x += (goal.x - at.x) * 0.12
    at.y += (goal.y - at.y) * 0.12
    const cx = w / 2
    const cy = h / 2
    const r = Math.min(w, h) * 0.34
    const angle = Math.atan2(at.y - cy, at.x - cx)
    const closeness = Math.max(0, 1 - Math.hypot(at.x - cx, at.y - cy) / reach)
    const bearing = Math.round(((angle * 180) / Math.PI + 450) % 360)

    for (let i = 0; i < ticks; i++) {
      const a = (i / ticks) * Math.PI * 2
      const facing = Math.max(0, Math.cos(a - angle)) ** 14
      const length = 5 + facing * (6 + closeness * 12)
      ctx.strokeStyle = facing > 0.4 ? accent : color
      ctx.globalAlpha = 0.2 + facing * 0.8
      ctx.lineWidth = 1.4
      ctx.beginPath()
      ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
      ctx.lineTo(cx + Math.cos(a) * (r + length), cy + Math.sin(a) * (r + length))
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    ctx.fillStyle = color
    ctx.textAlign = 'center'
    ctx.font = `500 ${Math.round(r * 0.34)}px ui-monospace, Menlo, monospace`
    ctx.fillText(`${bearing}°`, cx + r * 0.05, cy + r * 0.05)
    ctx.globalAlpha = 0.5
    ctx.font = `${Math.max(9, Math.round(r * 0.15))}px ui-monospace, Menlo, monospace`
    ctx.fillText(`near ${closeness.toFixed(2)}`, cx, cy + r * 0.36)
    ctx.globalAlpha = 1
    onRead?.({ bearing, closeness })
  }, { running })
  const pointer = usePointer(ref)
  return <canvas ref={ref} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />
}
