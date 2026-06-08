import { useEffect, useRef } from 'react'

export default function SpaceCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let W = window.innerWidth
    let H = window.innerHeight
    let stars = []
    let meteors = []

    function init() {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
      stars = Array.from({ length: 200 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.2,
        opacity: Math.random() * 0.7 + 0.1,
        speed: Math.random() * 0.01 + 0.003,
        twinkle: Math.random() * Math.PI * 2,
      }))
    }

    function spawnMeteor() {
      if (!meteors) return
      meteors.push({
        x: Math.random() * W * 1.4 - W * 0.2,
        y: -20,
        len: Math.random() * 100 + 50,
        speed: Math.random() * 4 + 3,
        opacity: Math.random() * 0.5 + 0.25,
        life: 0,
      })
    }

    init()

    const meteorInterval = setInterval(spawnMeteor, 2500)
    setTimeout(spawnMeteor, 500)

    function draw() {
      ctx.clearRect(0, 0, W, H)

      stars.forEach(s => {
        s.twinkle += s.speed
        const op = s.opacity * (0.55 + 0.45 * Math.sin(s.twinkle))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200,210,225,${op})`
        ctx.fill()
      })

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i]
        m.x += 1.8
        m.y += m.speed
        m.life++
        const tail = m.len * Math.min(1, m.life / 12)
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - tail * 0.65, m.y - tail)
        grad.addColorStop(0, `rgba(79,195,247,${m.opacity})`)
        grad.addColorStop(0.45, `rgba(200,210,225,${m.opacity * 0.35})`)
        grad.addColorStop(1, 'rgba(79,195,247,0)')
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(m.x - tail * 0.65, m.y - tail)
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.5
        ctx.stroke()
        if (m.y > H + 80) meteors.splice(i, 1)
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    const onResize = () => init()
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      clearInterval(meteorInterval)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}