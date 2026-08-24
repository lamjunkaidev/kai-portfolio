import { useEffect, useRef, useState } from 'react'

export function PointerLight() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    let x = window.innerWidth / 2
    let y = window.innerHeight / 3
    let rx = x
    let ry = y
    let frame = 0

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      root.style.setProperty('--mx', `${x}px`)
      root.style.setProperty('--my', `${y}px`)

      const target = e.target
      if (target instanceof HTMLElement) {
        setHovering(Boolean(target.closest('a, button, input, textarea')))
      }
    }

    const tick = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      if (dotRef.current) {
        dotRef.current.style.left = `${x}px`
        dotRef.current.style.top = `${y}px`
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`
        ringRef.current.style.top = `${ry}px`
      }
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    frame = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div className="pointer-light" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'is-hover' : ''}`} aria-hidden />
    </>
  )
}
