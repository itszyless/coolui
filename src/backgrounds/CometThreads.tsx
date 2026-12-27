'use client'

import { useCanvas } from '../useCanvas'

/** How bright the pattern is at a point. x and y are 0 in the middle, t is in seconds. */
function field(x: number, y: number, t: number) {
  let sum = 0
  for (let i = 0; i < 4; i++) {
    const lane = (i - 1.5) * 0.5
    const head = (((t * (0.35 + i * 0.08) + i * 0.37) % 1.6) / 1.6) * 5 - 2.2
    const back = head - (x + lane * 0.4)
    if (back > 0) sum += Math.exp(-back * 1.7) * Math.exp(-((y - lane) ** 2) * 60)
  }
  return sum
}

export interface CometThreadsProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Bright heads dragging long tails, as a stack of moving threads. Fills its parent. */
export function CometThreads({
  colors = ['#1e3a8a', '#60a5fa', '#ffffff'],
  gap = 11,
  speed = 1,
  running = true,
}: CometThreadsProps) {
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
