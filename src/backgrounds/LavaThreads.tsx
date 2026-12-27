'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  let sum = 0
  for (let i = 0; i < 5; i++) {
    const bx = Math.sin(t * (0.3 + i * 0.11) + i * 2.1) * 1.1
    const by = Math.cos(t * (0.4 + i * 0.07) + i * 1.3) * 0.7
    sum += 0.09 / (0.02 + (x - bx) ** 2 + (y - by) ** 2)
  }
  return (sum - 0.35) * 0.9
}

export interface LavaThreadsProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Slow blobs that merge and part, as a stack of moving threads. Fills its parent. */
export function LavaThreads({
  colors = ['#7c2d12', '#fb923c', '#fde68a'],
  gap = 11,
  speed = 1,
  running = true,
}: LavaThreadsProps) {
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
