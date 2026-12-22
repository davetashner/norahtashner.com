import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import './DynamicBackground.css'

const PALETTE_COLORS = {
  blue: {
    light: {
      bubbles: ['rgba(29, 110, 242, 0.16)', 'rgba(56, 189, 248, 0.22)', 'rgba(255, 255, 255, 0.72)'],
      sparkles: ['#1d6ef2', '#0ea5e9', '#38bdf8', '#ffffff', '#fbbf24'],
      stroke: 'rgba(255, 255, 255, 0.85)',
    },
    dark: {
      bubbles: ['rgba(96, 165, 250, 0.2)', 'rgba(56, 189, 248, 0.22)', 'rgba(255, 255, 255, 0.18)'],
      sparkles: ['#93c5fd', '#38bdf8', '#ffffff', '#fbbf24'],
      stroke: 'rgba(191, 219, 254, 0.45)',
    },
  },
  'pink-purple': {
    light: {
      bubbles: ['rgba(236, 72, 153, 0.18)', 'rgba(168, 85, 247, 0.18)', 'rgba(255, 255, 255, 0.72)'],
      sparkles: ['#ec4899', '#a855f7', '#f472b6', '#7c3aed', '#ffffff'],
      stroke: 'rgba(255, 255, 255, 0.85)',
    },
    dark: {
      bubbles: ['rgba(244, 114, 182, 0.24)', 'rgba(192, 132, 252, 0.22)', 'rgba(255, 255, 255, 0.16)'],
      sparkles: ['#f9a8d4', '#d8b4fe', '#f472b6', '#ffffff'],
      stroke: 'rgba(251, 207, 232, 0.45)',
    },
  },
}

function drawFourPointStar(ctx, x, y, radius, rotation, color, alpha) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.globalAlpha = alpha
  ctx.fillStyle = color
  ctx.beginPath()
  const inner = radius * 0.28
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : inner
    const angle = (i * Math.PI) / 4
    const px = Math.cos(angle) * r
    const py = Math.sin(angle) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function DynamicBackground() {
  const canvasRef = useRef(null)
  const { palette, theme } = useTheme()
  const colorsRef = useRef(PALETTE_COLORS.blue.light)

  useEffect(() => {
    const scheme = PALETTE_COLORS[palette] || PALETTE_COLORS.blue
    colorsRef.current = scheme[theme] || scheme.light
  }, [palette, theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    let ctx = null
    try {
      ctx = canvas.getContext('2d')
    } catch {
      ctx = null
    }
    if (!ctx) return undefined

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const bubbleCount = Math.min(28, Math.max(14, Math.floor((width * height) / 48000)))
    const starCount = Math.min(30, Math.max(16, Math.floor((width * height) / 42000)))

    const bubbles = Array.from({ length: bubbleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 10 + Math.random() * 28,
      speedY: 0.25 + Math.random() * 0.55,
      swayAmp: 0.25 + Math.random() * 0.55,
      swaySpeed: 0.008 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2,
      colorIndex: i % 3,
      vx: 0,
      vy: 0,
    }))

    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 4 + Math.random() * 7,
      speedY: 0.14 + Math.random() * 0.35,
      twinkleSpeed: 0.02 + Math.random() * 0.03,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.012,
      colorIndex: i,
    }))

    const pointerTrails = []
    const pointer = { x: -9999, y: -9999, active: false }
    let lastTrailTime = 0

    const handlePointerMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true

      if (reducedMotion) return
      const now = performance.now()
      if (now - lastTrailTime > 55 && pointerTrails.length < 36) {
        lastTrailTime = now
        const sparklePalette = colorsRef.current.sparkles
        pointerTrails.push({
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -0.6 - Math.random() * 0.9,
          radius: 4 + Math.random() * 5,
          life: 1,
          rotation: Math.random() * Math.PI,
          color: sparklePalette[Math.floor(Math.random() * sparklePalette.length)],
        })
      }
    }

    const handlePointerLeave = () => {
      pointer.active = false
    }

    const drawFrame = (tick) => {
      const paletteSet = colorsRef.current
      ctx.clearRect(0, 0, width, height)

      // Floating glossy bubbles
      for (const b of bubbles) {
        if (!reducedMotion) {
          b.phase += b.swaySpeed
          b.y -= b.speedY
          b.x += Math.sin(b.phase) * b.swayAmp + b.vx
          b.y += b.vy
          b.vx *= 0.94
          b.vy *= 0.94

          if (pointer.active) {
            const dx = b.x - pointer.x
            const dy = b.y - pointer.y
            const dist = Math.hypot(dx, dy)
            if (dist < 130 && dist > 1) {
              const force = ((130 - dist) / 130) * 0.35
              b.vx += (dx / dist) * force
              b.vy += (dy / dist) * force
            }
          }

          if (b.y < -b.radius * 2) {
            b.y = height + b.radius * 2
            b.x = Math.random() * width
          }
          if (b.x < -b.radius * 2) b.x = width + b.radius * 2
          if (b.x > width + b.radius * 2) b.x = -b.radius * 2
        }

        ctx.save()
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2)
        ctx.fillStyle = paletteSet.bubbles[b.colorIndex % paletteSet.bubbles.length]
        ctx.fill()
        ctx.lineWidth = 1.4
        ctx.strokeStyle = paletteSet.stroke
        ctx.stroke()

        // Specular highlight arc for playful bubble sheen
        ctx.beginPath()
        ctx.arc(
          b.x - b.radius * 0.28,
          b.y - b.radius * 0.28,
          b.radius * 0.35,
          Math.PI * 1.05,
          Math.PI * 1.65
        )
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)'
        ctx.lineWidth = Math.max(1.5, b.radius * 0.1)
        ctx.lineCap = 'round'
        ctx.stroke()
        ctx.restore()
      }

      // Twinkling 4-point stars
      for (const s of stars) {
        if (!reducedMotion) {
          s.phase += s.twinkleSpeed
          s.y -= s.speedY
          s.rotation += s.rotSpeed
          if (s.y < -20) {
            s.y = height + 20
            s.x = Math.random() * width
          }
        }
        const alpha = reducedMotion ? 0.5 : 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase + tick * 0.001))
        const color = paletteSet.sparkles[s.colorIndex % paletteSet.sparkles.length]
        drawFourPointStar(ctx, s.x, s.y, s.radius, s.rotation, color, alpha)
      }

      // Pointer sparkle trails
      for (let i = pointerTrails.length - 1; i >= 0; i--) {
        const p = pointerTrails[i]
        p.x += p.vx
        p.y += p.vy
        p.rotation += 0.06
        p.life -= 0.025
        if (p.life <= 0) {
          pointerTrails.splice(i, 1)
        } else {
          drawFourPointStar(ctx, p.x, p.y, p.radius * p.life, p.rotation, p.color, p.life * 0.9)
        }
      }
    }

    if (reducedMotion) {
      drawFrame(0)
      window.addEventListener('resize', resize)
      return () => window.removeEventListener('resize', resize)
    }

    let frameId = 0
    const loop = (tick) => {
      drawFrame(tick)
      frameId = window.requestAnimationFrame(loop)
    }
    frameId = window.requestAnimationFrame(loop)

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return (
    <div className="dynamic-bg" aria-hidden="true">
      <div className="dynamic-bg-wash" />

      {/* Organic drifting aurora & cloud blobs */}
      <div className="dynamic-bg-orbs">
        <span className="bg-orb bg-orb-1" />
        <span className="bg-orb bg-orb-2" />
        <span className="bg-orb bg-orb-3" />
        <span className="bg-orb bg-orb-4" />
      </div>

      {/* Flowing animated SVG wave ribbons */}
      <div className="dynamic-bg-waves">
        <svg
          className="bg-wave bg-wave-back"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path d="M0,192L48,181.3C96,171,192,149,288,160C384,171,480,213,576,208C672,203,768,149,864,133.3C960,117,1056,139,1152,165.3C1248,192,1344,224,1392,240L1440,256L1440,320L0,320Z" />
        </svg>
        <svg
          className="bg-wave bg-wave-front"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path d="M0,224L60,213.3C120,203,240,181,360,186.7C480,192,600,224,720,218.7C840,213,960,171,1080,154.7C1200,139,1320,149,1380,154.7L1440,160L1440,320L0,320Z" />
        </svg>
      </div>

      {/* Interactive bubbles & twinkling stars canvas */}
      <canvas ref={canvasRef} className="dynamic-bg-canvas" />
    </div>
  )
}

export default DynamicBackground
