'use client'

import { useCanvas } from '../useCanvas'

/** How loud it is at position p (0 to 1) along the shape. */
function shape(p: number, t: number, level: number) {
  return level * Math.exp(-((p - 0.5) ** 2) * 9) * (0.75 + 0.25 * Math.sin(t * 6 + p * 9))
}

export interface SwellBarsProps {
  /** 0 to 1. A simulated voice plays when this is missing. */
  level?: number
  color?: string
  width?: number
  height?: number
  speed?: number
  running?: boolean
}

/** Rounded bars, loudest in the middle. Pass the volume as `level`, or leave it out for a simulated voice. */
export function SwellBars({
  level,
  color = '#ffffff',
  width = 220,
  height = 90,
  speed = 1,
  running = true,
}: SwellBarsProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const volume = level ?? 0.45 + 0.35 * Math.sin(t * 1.7) + 0.2 * Math.sin(t * 4.1)
      const loud = (p: number, at: number) => Math.min(1, Math.max(0.03, shape(p, at, Math.max(0, volume))))
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      const count = 30
      const step = w / count
      for (let i = 0; i < count; i++) {
        const tall = Math.max(3, loud(i / (count - 1), t) * h)
        ctx.fillRect(i * step + step * 0.25, (h - tall) / 2, step * 0.5, tall)
      }
      ctx.globalAlpha = 1
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width, height, maxWidth: '100%' }} />
}
