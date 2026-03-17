'use client'
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const mx = useRef(0), my = useRef(0)
  const rx = useRef(0), ry = useRef(0)
  const raf = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      mx.current = e.clientX
      my.current = e.clientY
      if (dot.current) {
        dot.current.style.left = e.clientX + 'px'
        dot.current.style.top = e.clientY + 'px'
      }
    }
    const onDown = () => {
      dot.current?.classList.add('click')
      ring.current?.classList.add('active')
    }
    const onUp = () => {
      dot.current?.classList.remove('click')
      ring.current?.classList.remove('active')
    }

    const addActive = () => {
      dot.current?.classList.add('active')
      ring.current?.classList.add('active')
    }
    const removeActive = () => {
      dot.current?.classList.remove('active')
      ring.current?.classList.remove('active')
    }

    const updateInteractable = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', addActive)
        el.addEventListener('mouseleave', removeActive)
      })
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    updateInteractable()

    const loop = () => {
      rx.current += (mx.current - rx.current) * 0.1
      ry.current += (my.current - ry.current) * 0.1
      if (ring.current) {
        ring.current.style.left = rx.current + 'px'
        ring.current.style.top = ry.current + 'px'
      }
      raf.current = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
