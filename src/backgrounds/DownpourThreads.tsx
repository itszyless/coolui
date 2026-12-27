'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  const column = Math.floor(x * 9)
  const random = Math.abs(Math.sin(column * 91.7) * 437.5) % 1
  const fall = (((y * 0.5 - t * (0.25 + random * 0.5) + random * 9) % 1) + 1) % 1
  return (1 - fall) ** 4
}

export interface DownpourThreadsProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Streaks falling at their own pace, as a stack of moving threads. Fills its parent. */
export function DownpourThreads({
  colors = ['#164e63', '#22d3ee', '#ecfeff'],
  gap = 11,
  speed = 1,
  running = true,
}: DownpourThreadsProps) {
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
