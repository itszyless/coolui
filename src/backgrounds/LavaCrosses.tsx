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

export interface LavaCrossesProps {
  /** From quiet to bright. */
  colors?: string[]
  /** Distance between marks in px. */
  gap?: number
  speed?: number
  running?: boolean
}

/** Slow blobs that merge and part, in small plus signs. Fills its parent. */
export function LavaCrosses({
  colors = ['#7c2d12', '#fb923c', '#fde68a'],
  gap = 16,
  speed = 1,
  running = true,
}: LavaCrossesProps) {
  const ref = useCanvas(
    (ctx, w, h, t) => {
      ctx.lineCap = 'round'
      const unit = Math.min(w, h) / 2
      for (let y = (h % gap || gap) / 2; y < h; y += gap)
        for (let x = (w % gap || gap) / 2; x < w; x += gap) {
          const v = Math.min(1, Math.max(0, field((x - w / 2) / unit, (y - h / 2) / unit, t)))
          if (v < 0.03) continue
          const tone = colors[Math.min(colors.length - 1, Math.floor(v * colors.length))]
          const arm = v * gap * 0.36
          ctx.strokeStyle = tone
          ctx.lineWidth = 1.3
          ctx.beginPath()
          ctx.moveTo(x - arm, y)
          ctx.lineTo(x + arm, y)
          ctx.moveTo(x, y - arm)
          ctx.lineTo(x, y + arm)
          ctx.stroke()
        }
    },
    { running, speed },
  )
  return <canvas ref={ref} aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }} />
}
