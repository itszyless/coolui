'use client'

import { useRef } from 'react'
import { useCanvas } from './useCanvas'

export interface PixelBloomProps {
  /** Loading progress from 0 to 1. Leave it out to loop the whole sequence. */
  progress?: number
  /** Side of each cell in px. */
  cell?: number
  colors?: string[]
  /** Changes the picture that blooms. */
  seed?: number
  speed?: number
  running?: boolean
}

const noise = (x: number, y: number, s: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453
  return n - Math.floor(n)
}
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const ease = (v: number) => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c) }

/** A grid of pixels that hums while it waits, then blooms into a picture. */
export function PixelBloom({
  progress, cell = 12, colors = ['#5eead4', '#818cf8', '#f472b6'], seed = 1, speed = 1, running = true,
}: PixelBloomProps) {
  const small = useRef<HTMLCanvasElement | null>(null)
  const ref = useCanvas((ctx, w, h, t) => {
    const loop = (t % 7) / 7
    const p = progress ?? (loop < 0.9 ? loop / 0.7 : (1 - loop) * 10)
    const stops = colors.map(rgb)
    const colorAt = (x: number, y: number) => {
      const field = 0.5 + 0.28 * Math.sin(x * 3.1 + seed * 2 + y * 2) + 0.22 * Math.sin(y * 4.3 - x * 1.7 + seed * 5)
      const at = Math.max(0, Math.min(0.999, field)) * (stops.length - 1)
      const i = Math.floor(at)
      const next = stops[i + 1] ?? stops[i]
      const light = 0.45 + 0.6 * (1 - y)
      return stops[i].map((v, c) => Math.min(255, (v + (next[c] - v) * (at - i)) * light))
    }
    const cols = Math.ceil(w / cell)
    const rows = Math.ceil(h / cell)
    const picture = ease((p - 0.8) / 0.2)

    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const born = ease((p - 0.25 - noise(x, y, seed) * 0.3 - (1 - y / rows) * 0.15) * 8)
      const hum = 24 + 34 * noise(x, y, 3) * (0.5 + 0.5 * Math.sin(t * 4 + noise(x, y, 9) * 20))
      const c = colorAt(x / cols, y / rows)
      ctx.fillStyle = `rgb(${c.map((v) => hum + (v - hum) * born).join(',')})`
      ctx.fillRect(x * cell, y * cell, cell - 1 + picture, cell - 1 + picture)
    }
    if (picture > 0) {
      const image = (small.current ??= document.createElement('canvas'))
      image.width = image.height = 24
      const pen = image.getContext('2d')!
      for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
        pen.fillStyle = `rgb(${colorAt(x / 24, y / 24).join(',')})`
        pen.fillRect(x, y, 1, 1)
      }
      ctx.globalAlpha = picture
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(image, 0, 0, w, h)
      ctx.globalAlpha = 1
    }
  }, { running, speed })
  return <canvas ref={ref} role="img" aria-label="Generated picture" style={{ width: '100%', height: '100%', display: 'block' }} />
}
