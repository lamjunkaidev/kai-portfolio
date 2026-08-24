import { useCallback, type PointerEvent } from 'react'

export function useCardLight() {
  const onPointerMove = useCallback((e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--lx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--ly', `${e.clientY - rect.top}px`)
  }, [])

  return { onPointerMove }
}
