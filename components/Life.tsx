import { useEffect, useRef, useState } from 'react'

const COLS = 60
const ROWS = 32
const CELL = 12

const randomGrid = () => Array.from({ length: ROWS * COLS }, () => Math.random() < 0.28)

function step(grid: boolean[]) {
  return grid.map((alive, i) => {
    const x = i % COLS
    const y = (i - x) / COLS
    let n = 0
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue
        // 端はトーラス状につなぐ
        if (grid[((y + dy + ROWS) % ROWS) * COLS + ((x + dx + COLS) % COLS)]) n++
      }
    }
    return alive ? n === 2 || n === 3 : n === 3
  })
}

/** コンウェイのライフゲーム。セルをクリックで反転 */
export function Life() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [grid, setGrid] = useState<boolean[]>(() => Array(ROWS * COLS).fill(false))
  const [running, setRunning] = useState(false)
  const [generation, setGeneration] = useState(0)

  // SSG の HTML と一致させるため、乱数はマウント後に入れる
  useEffect(() => setGrid(randomGrid()), [])

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setGrid(step)
      setGeneration((g) => g + 1)
    }, 100)
    return () => clearInterval(id)
  }, [running])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const brand = getComputedStyle(canvas).getPropertyValue('--rp-c-brand') || '#e8590c'
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = brand
    grid.forEach((alive, i) => {
      if (alive) ctx.fillRect((i % COLS) * CELL + 1, Math.floor(i / COLS) * CELL + 1, CELL - 2, CELL - 2)
    })
  }, [grid])

  const toggle = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * COLS)
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * ROWS)
    setGrid((g) => g.map((v, i) => (i === y * COLS + x ? !v : v)))
  }
  const reset = (next: boolean[]) => {
    setGrid(next)
    setGeneration(0)
  }

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={COLS * CELL}
        height={ROWS * CELL}
        onClick={toggle}
        style={{ width: '100%', border: '1px solid var(--rp-c-divider)', borderRadius: 8, cursor: 'pointer' }}
      />
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8, fontSize: 14 }}>
        <button type="button" onClick={() => setRunning(!running)}>
          {running ? '⏸ 停止' : '▶ 開始'}
        </button>
        <button
          type="button"
          onClick={() => {
            setGrid(step)
            setGeneration((g) => g + 1)
          }}
        >
          ⏭ 1 世代
        </button>
        <button type="button" onClick={() => reset(randomGrid())}>
          🎲 ランダム
        </button>
        <button type="button" onClick={() => reset(Array(ROWS * COLS).fill(false))}>
          🧹 クリア
        </button>
        <span>
          世代 {generation} ・ 生存 {grid.filter(Boolean).length}
        </span>
      </div>
    </div>
  )
}
