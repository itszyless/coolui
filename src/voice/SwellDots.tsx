'use client'

import { useCanvas } from '../useCanvas'

/** How loud it is at position p (0 to 1) along the shape. */
function shape(p: number, t: number, level: number) {
  return level * Math.exp(-((p - 0.5) ** 2) * 9) * (0.75 + 0.25 * Math.sin(t * 6 + p * 9))
}

export interface SwellDotsProps {
  /** 0 to 1. A simulated voice plays when this is missing. */
  level?: number
  color?: string
  width?: number
  height?: number
  speed?: number
  running?: boolean
}

/** Stacked dots, loudest in the middle. Pass the volume as `level`, or leave it out for a simulated voice. */
export function SwellDots({
  level,
  color = '#ffffff',
  width = 220,
  height = 90,
  speed = 1,
  running = true,
}: SwellDotsProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const volume = level ?? 0.45 + 0.35 * Math.sin(t * 1.7) + 0.2 * Math.sin(t * 4.1)
      const loud = (p: number, at: number) => Math.min(1, Math.max(0.03, shape(p, at, Math.max(0, volume))))
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineCap = 'round'
      const gap = 9
      const cols = Math.floor(w / gap)
      const rows = Math.floor(h / gap / 2)
      for (let i = 0; i < cols; i++) {
        const lit = loud(i / (cols - 1), t) * rows
        for (let j = -rows; j <= rows; j++) {
          ctx.globalAlpha = Math.abs(j) <= lit ? 1 : 0.1
          ctx.beginPath()
          ctx.arc((i + 0.5) * gap, h / 2 + j * gap, 2, 0, 7)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width, height, maxWidth: '100%' }} />
}
