'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  const a = Math.sin(Math.hypot(x - Math.sin(t * 0.5) * 0.5, y) * 13)
  const b = Math.sin(Math.hypot(x + Math.sin(t * 0.4) * 0.5, y - 0.2) * 13)
  return 0.5 + 0.5 * a * b
}

export interface MoireThreadsProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Two ring patterns interfering, as a stack of moving threads. Fills its parent. */
export function MoireThreads({
  colors = ['#3f3f46', '#a1a1aa', '#ffffff'],
  gap = 11,
  speed = 1,
  running = true,
}: MoireThreadsProps) {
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
