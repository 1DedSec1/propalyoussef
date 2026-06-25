'use client'

import { useEffect, useRef } from 'react'

export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number; speed: number }[] = []

    for (let i = 0; i < 50; i++) {
      const speed = Math.random() < 0.3 ? 1.6 + Math.random() * 0.4 : 1.0
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.26,
        vy: (Math.random() - 0.5) * 0.26,
        size: Math.random() * 3 + 0.6,
        alpha: Math.random() * 0.4 + 0.1,
        speed,
      })
    }

    const animate = () => {
      time += 0.005
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Glowing lines
      for (let i = 0; i < 3; i++) {
        const y = canvas.height * (0.2 + i * 0.3) + Math.sin(time + i) * 30
        const gradient = ctx.createLinearGradient(0, y, canvas.width, y)
        gradient.addColorStop(0, 'transparent')
        gradient.addColorStop(0.3, `rgba(0, 212, 170, ${0.025 + Math.sin(time + i) * 0.012})`)
        gradient.addColorStop(0.5, `rgba(0, 212, 170, ${0.05 + Math.sin(time + i * 1.5) * 0.025})`)
        gradient.addColorStop(0.7, `rgba(0, 212, 170, ${0.025 + Math.sin(time + i) * 0.012})`)
        gradient.addColorStop(1, 'transparent')

        ctx.strokeStyle = gradient
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(0, y)
        for (let x = 0; x < canvas.width; x += 5) {
          const waveY = y + Math.sin(x * 0.005 + time * 2 + i * 2) * 15
          ctx.lineTo(x, waveY)
        }
        ctx.stroke()
      }

      // Particles
      particles.forEach((p) => {
        p.x += p.vx * p.speed
        p.y += p.vy * p.speed

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        // Glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 212, 170, ${p.alpha * 0.15})`
        ctx.fill()

        // Core
        ctx.fillStyle = `rgba(0, 212, 170, ${p.alpha})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.8 }}
    />
  )
}
