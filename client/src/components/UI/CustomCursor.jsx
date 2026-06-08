import { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  let mouseX = 0, mouseY = 0
  let ringX = 0, ringY = 0
  let rafId

  useEffect(() => {
    // Hide on mobile/touch
    if (window.matchMedia('(hover: none)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current

    const onMove = (e) => { mouseX = e.clientX; mouseY = e.clientY }
    document.addEventListener('mousemove', onMove)

    function animate() {
      if (dot) { dot.style.left = mouseX + 'px'; dot.style.top = mouseY + 'px' }
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      if (ring) { ring.style.left = ringX + 'px'; ring.style.top = ringY + 'px' }
      rafId = requestAnimationFrame(animate)
    }
    animate()

    const hoverEls = document.querySelectorAll('a, button, .card, .project-card, .social-card, .skill-category')
    const on = () => setHovering(true)
    const off = () => setHovering(false)
    hoverEls.forEach(el => { el.addEventListener('mouseenter', on); el.addEventListener('mouseleave', off) })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'hovering' : ''}`} />
    </>
  )
}
