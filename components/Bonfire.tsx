import { useEffect, useRef, useState } from 'react'

type Particle = { x: number; y: number; vx: number; vy: number; life: number; size: number }

/** canvas で描く焚き火。マウスの左右位置が風になる */
export function Bonfire({ height = 320, controls = false }: { height?: number; controls?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [power, setPower] = useState(6)
  const [running, setRunning] = useState(true)
  const state = useRef({ power, wind: 0 })
  state.current.power = power

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !running) return
    const particles: Particle[] = []
    let raf = 0

    const resize = () => {
      canvas.width = canvas.clientWidth
      canvas.height = height
    }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      state.current.wind = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    }
    const frame = () => {
      const { width: w, height: h } = canvas
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = 'rgba(12, 14, 22, 0.35)'
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < state.current.power; i++) {
        particles.push({
          x: w / 2 + (Math.random() - 0.5) * 60,
          y: h - 24,
          vx: (Math.random() - 0.5) * 1.2,
          vy: -(1.5 + Math.random() * 2.5),
          life: 1,
          size: 6 + Math.random() * 14,
        })
      }
      ctx.globalCompositeOperation = 'lighter'
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.vx += state.current.wind * 0.04
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.012 + Math.random() * 0.01
        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }
        const r = p.size * p.life
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r)
        g.addColorStop(0, `hsla(${10 + 40 * p.life}, 100%, 60%, ${p.life * 0.6})`)
        g.addColorStop(1, 'hsla(10, 100%, 50%, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fill()
      }
      // 薪
      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = '#5b3a21'
      ctx.fillRect(w / 2 - 50, h - 22, 100, 8)
      ctx.fillRect(w / 2 - 40, h - 14, 80, 8)
      raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)
    canvas.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointermove', onMove)
    }
  }, [height, running])

  return (
    <div>
      <canvas
        ref={canvasRef}
        aria-label="焚き火のアニメーション"
        style={{ width: '100%', height, display: 'block', borderRadius: 12, background: '#0c0e16' }}
      />
      {controls && (
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 8, fontSize: 14 }}>
          <label>
            火力 {power}{' '}
            <input type="range" min={1} max={20} value={power} onChange={(e) => setPower(Number(e.target.value))} />
          </label>
          <button type="button" onClick={() => setRunning(!running)}>
            {running ? '⏸ 止める' : '▶ 再開'}
          </button>
          <span style={{ opacity: 0.7 }}>マウスを左右に動かすと風が吹きます</span>
        </div>
      )}
    </div>
  )
}
