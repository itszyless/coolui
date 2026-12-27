'use client'

import { useCanvas } from './useCanvas'

export interface EchoBarsProps {
  /** Loudness from 0 to 1. Leave it out to play a simulated voice. */
  level?: number
  colors?: string[]
  bars?: number
  /** Width of each bar in px. */
  thickness?: number
  speed?: number
  running?: boolean
}

/** Bars that rise and fall with a voice. */
export function EchoBars({
  level, colors = ['#5eead4', '#818cf8', '#f472b6'], bars = 32, thickness = 3, speed = 1, running = true,
}: EchoBarsProps) {
  const ref = useCanvas((ctx, w, h, t) => {
    const loud = level ?? 0.65 + 0.25 * Math.sin(t * 1.7) * Math.sin(t * 0.6 + 1) + 0.1 * Math.sin(t * 5)
    const paint = ctx.createLinearGradient(0, 0, w, 0)
    colors.forEach((c, i) => paint.addColorStop(colors.length > 1 ? i / (colors.length - 1) : 0, c))
    ctx.strokeStyle = paint
    ctx.lineCap = 'round'
    ctx.lineWidth = thickness
    for (let i = 0; i < bars; i++) {
      const p = (i + 0.5) / bars
      const envelope = Math.sin(p * Math.PI) ** 1.4
      const wave = 0.5 + 0.5 * Math.sin(i * 1.3 + t * 6) * Math.cos(i * 0.45 - t * 3.1)
      const half = Math.max(0.5, envelope * wave * Math.max(0, loud) * (h / 2 - thickness))
      ctx.globalAlpha = 0.35 + 0.65 * envelope
      ctx.beginPath()
      ctx.moveTo(p * w, h / 2 - half)
      ctx.lineTo(p * w, h / 2 + half)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  }, { running, speed })
  return <canvas ref={ref} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />
}
