'use client'

import { useRef } from 'react'
import { useCanvas } from '../useCanvas'
import { usePointer, wander } from '../usePointer'

interface Part {
  x: number
  y: number
  s: number
  a: number
  i: number
  vx?: number
  vy?: number
}

export interface ChasingDashesProps {
  color?: string
  running?: boolean
}

/** Short dashes that follow in a line. Fills its parent and wanders alone until a pointer arrives. */
export function ChasingDashes({ color = '#ffffff', running = true }: ChasingDashesProps) {
  const store = useRef<Part[]>([])
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const to = pointer.current ?? wander(w, h, t)
      const parts = store.current
      if (!parts.length) for (let i = 0; i < 16; i++) parts.push({ x: to.x, y: to.y, s: 0, a: 0, i })
      parts.forEach((p, i) => {
        const lead = i ? parts[i - 1] : to
        p.a = Math.atan2(lead.y - p.y, lead.x - p.x)
        p.x += (lead.x - p.x) * 0.32
        p.y += (lead.y - p.y) * 0.32
        p.s = 1 - i / parts.length
      })
      store.current = parts
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineWidth = 1.5
      for (const p of parts) {
        ctx.globalAlpha = Math.min(1, 0.15 + p.s)
        const reach = 3 + p.s * 10
        ctx.beginPath()
        ctx.moveTo(p.x - Math.cos(p.a) * reach, p.y - Math.sin(p.a) * reach)
        ctx.lineTo(p.x + Math.cos(p.a) * reach, p.y + Math.sin(p.a) * reach)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    },
    { running },
  )
  const pointer = usePointer(ref)
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }} />
}
