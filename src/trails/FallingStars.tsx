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

export interface FallingStarsProps {
  color?: string
  running?: boolean
}

/** Pointed stars that drop away like confetti. Fills its parent and wanders alone until a pointer arrives. */
export function FallingStars({ color = '#ffffff', running = true }: FallingStarsProps) {
  const store = useRef<Part[]>([])
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const to = pointer.current ?? wander(w, h, t)
      let parts = store.current
      if (parts.length < 60)
        parts.push({
          x: to.x,
          y: to.y,
          s: 1,
          a: Math.random() * 6,
          i: Math.floor(Math.random() * 90),
          vx: Math.random() * 3 - 1.5,
          vy: -1.5 - Math.random(),
        })
      parts = parts.filter((p) => p.s > 0.03)
      parts.forEach((p) => {
        p.vy! += 0.09
        p.x += p.vx!
        p.y += p.vy!
        p.a += 0.05
        p.s -= 0.019
      })
      store.current = parts
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineWidth = 1.5
      for (const p of parts) {
        ctx.globalAlpha = Math.min(1, 0.15 + p.s)
        const reach = 3 + p.s * 11
        ctx.beginPath()
        for (let k = 0; k < 8; k++) {
          const r = k % 2 ? reach * 0.32 : reach
          ctx.lineTo(p.x + Math.cos(p.a + k * 0.7854) * r, p.y + Math.sin(p.a + k * 0.7854) * r)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 1
    },
    { running },
  )
  const pointer = usePointer(ref)
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }} />
}
