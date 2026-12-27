'use client'

import { useCanvas } from '../useCanvas'

/** How loud it is at position p (0 to 1) along the shape. */
function shape(p: number, t: number, level: number) {
  const side = 0.5 + 0.5 * Math.sin(t * 2.2)
  return level * (0.1 + 0.9 * (p * side + (1 - p) * (1 - side)) ** 1.6)
}

export interface SeesawBlobProps {
  /** 0 to 1. A simulated voice plays when this is missing. */
  level?: number
  color?: string
  width?: number
  height?: number
  speed?: number
  running?: boolean
}

/** A soft body, tipping from side to side. Pass the volume as `level`, or leave it out for a simulated voice. */
export function SeesawBlob({
  level,
  color = '#ffffff',
  width = 150,
  height = 150,
  speed = 1,
  running = true,
}: SeesawBlobProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const volume = level ?? 0.45 + 0.35 * Math.sin(t * 1.7) + 0.2 * Math.sin(t * 4.1)
      const loud = (p: number, at: number) => Math.min(1, Math.max(0.03, shape(p, at, Math.max(0, volume))))
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      const base = Math.min(w, h) * 0.27
      for (let layer = 2; layer >= 0; layer--) {
        ctx.globalAlpha = [1, 0.28, 0.12][layer]
        ctx.beginPath()
        for (let i = 0; i <= 90; i++) {
          const a = (i / 90) * 6.2832
          const p = Math.abs((i / 90) * 2 - 1)
          const r = base * (1 + layer * 0.16) + Math.sin(a * 5 + t * 2 + layer) * loud(p, t) * base * 0.32
          ctx.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 1
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width, height, maxWidth: '100%' }} />
}
