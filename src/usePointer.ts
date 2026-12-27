'use client'

import { useEffect, useRef, type RefObject } from 'react'

/** Tracks the pointer over an element, in px from its top left. `null` while it is elsewhere. */
export function usePointer(target: RefObject<HTMLElement | null>) {
  const point = useRef<{ x: number; y: number } | null>(null)
  useEffect(() => {
    const el = target.current!
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect()
      point.current = {
        x: ((e.clientX - box.left) / box.width) * el.clientWidth,
        y: ((e.clientY - box.top) / box.height) * el.clientHeight,
      }
    }
    const leave = () => { point.current = null }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [target])
  return point
}

/** A wandering stand-in used until a real pointer arrives. */
export const wander = (w: number, h: number, t: number) => ({
  x: w * (0.5 + 0.3 * Math.sin(t * 0.8)),
  y: h * (0.45 + 0.24 * Math.sin(t * 1.1 + 1)),
})
