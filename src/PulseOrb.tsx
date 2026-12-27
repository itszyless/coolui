'use client'

import { useCanvas } from './useCanvas'

export interface PulseOrbProps {
  /** What the agent is doing. Each mood moves the points differently. */
  mood?: 'idle' | 'thinking' | 'listening' | 'solving'
  size?: number
  speed?: number
  /** Number of points on the sphere. */
  points?: number
  color?: string
  running?: boolean
  label?: string
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5))

/** A sphere of points that shows an agent is busy. */
export function PulseOrb({
  mood = 'thinking', size = 64, speed = 1, points = 180, color = '#ffffff', running = true, label = 'Working',
}: PulseOrbProps) {
  const ref = useCanvas((ctx, w, h, t) => {
    const r = Math.min(w, h) * 0.4
    // Small orbs get fewer points so they stay readable.
    const count = Math.round(Math.min(points, 24 + r * 6))
    ctx.fillStyle = color
    for (let i = 0; i < count; i++) {
      let y = 1 - (2 * (i + 0.5)) / count
      const ring = Math.sqrt(1 - y * y)
      let spin = i * GOLDEN + t * 0.6
      let reach = 1
      let glow = 1
      if (mood === 'thinking') glow = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(y * 4 + spin - t * 3.4))
      if (mood === 'listening') reach = 1 + 0.16 * Math.abs(Math.sin(t * 4 + y * 6))
      if (mood === 'solving') {
        spin += Math.sin(t * 1.4) * y * 2.6
        y *= 0.75 + 0.25 * Math.cos(t * 1.4)
      }
      const x = Math.cos(spin) * ring * reach
      const depth = (Math.sin(spin) * ring * reach + 1.2) / 2.4
      ctx.globalAlpha = (0.12 + Math.max(0, Math.min(1, depth)) * 0.88) * glow
      ctx.beginPath()
      ctx.arc(w / 2 + x * r, h / 2 + y * r * reach, Math.max(0.55, (r / 42) * (0.5 + depth) * (0.6 + glow * 0.6)), 0, 7)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }, { running, speed })
  return <canvas ref={ref} role="img" aria-label={label} style={{ width: size, height: size, display: 'block' }} />
}
