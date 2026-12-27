'use client'

import { useEffect, useRef } from 'react'

type Draw = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => void

/** Runs a 2D canvas loop: sharp on retina, paused off-screen, still under reduced motion. */
export function useCanvas(draw: Draw, { running = true, speed = 1 } = {}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const latest = useRef({ draw, speed })
  const clock = useRef(1.5)
  const repaint = useRef(() => {})

  useEffect(() => {
    latest.current = { draw, speed }
    repaint.current()
  })

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let last = 0
    let visible = true

    const paint = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      const { clientWidth: w, clientHeight: h } = canvas
      if (!w || !h) return
      const pw = Math.round(w * ratio)
      const ph = Math.round(h * ratio)
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw
        canvas.height = ph
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.clearRect(0, 0, w, h)
      latest.current.draw(ctx, w, h, clock.current)
    }
    const still = () => !running || reduced.matches
    const tick = (now: number) => {
      clock.current += Math.min((now - last) / 1000, 0.05) * latest.current.speed
      last = now
      paint()
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (still() || !visible) return paint()
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const paintIfStill = () => { if (still()) paint() }

    repaint.current = paintIfStill
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    const sized = new ResizeObserver(paintIfStill)
    seen.observe(canvas)
    sized.observe(canvas)
    reduced.addEventListener('change', sync)
    canvas.addEventListener('pointermove', paintIfStill)
    sync()
    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      sized.disconnect()
      reduced.removeEventListener('change', sync)
      canvas.removeEventListener('pointermove', paintIfStill)
      repaint.current = () => {}
    }
  }, [running])

  return ref
}
