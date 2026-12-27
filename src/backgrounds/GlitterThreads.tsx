'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  const seed = Math.abs(Math.sin(Math.round(x * 40) * 12.9 + Math.round(y * 40) * 78.2) * 43758.5) % 1
  return 0.12 + Math.max(0, Math.sin(t * (0.6 + seed) + seed * 40)) ** 12
}

export interface GlitterThreadsProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Points that flash at random, as a stack of moving threads. Fills its parent. */
export function GlitterThreads({
  colors = ['#3f3f46', '#a1a1aa', '#ffffff'],
  gap = 11,
  speed = 1,
  running = true,
}: GlitterThreadsProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      const unit = Math.min(w, h) / 2
      ctx.lineWidth = 1.2
      let row = 0
      for (let y = gap; y < h + gap; y += gap) {
        ctx.strokeStyle = colors[row++ % colors.length]
        ctx.beginPath()
        for (let x = 0; x <= w + 6; x += 6) {
          const v = Math.min(1, Math.max(0, field((x - w / 2) / unit, (y - h / 2) / unit, t)))
          ctx.lineTo(x, y - v * gap * 1.7)
        }
        ctx.stroke()
      }
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }} />
}
