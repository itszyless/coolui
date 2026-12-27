'use client'

import { useCanvas } from '../useCanvas'

/** How loud it is at position p (0 to 1) along the shape. */
function shape(p: number, t: number, level: number) {
  const far = Math.abs(p - 0.5) * 2
  return level * (0.5 + 0.5 * Math.sin(far * 9 - t * 6)) * (1 - far * 0.6)
}

export interface ReverbLineProps {
  /** 0 to 1. A simulated voice plays when this is missing. */
  level?: number
  color?: string
  width?: number
  height?: number
  speed?: number
  running?: boolean
}

/** One taut string, rippling out from the centre. Pass the volume as `level`, or leave it out for a simulated voice. */
export function ReverbLine({
  level,
  color = '#ffffff',
  width = 240,
  height = 100,
  speed = 1,
  running = true,
}: ReverbLineProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const volume = level ?? 0.45 + 0.35 * Math.sin(t * 1.7) + 0.2 * Math.sin(t * 4.1)
      const loud = (p: number, at: number) => Math.min(1, Math.max(0.03, shape(p, at, Math.max(0, volume))))
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      for (let x = 0; x <= w; x += 2) {
        const p = x / w
        ctx.lineTo(x, h / 2 + Math.sin(p * 34 - t * 7) * loud(p, t) * h * 0.46 * Math.sin(p * Math.PI))
      }
      ctx.stroke()
      ctx.globalAlpha = 1
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width, height, maxWidth: '100%' }} />
}
