import { useDark } from '@rspress/core/runtime'
import { useEffect, useRef, useState } from 'react'

const INITIAL = `flowchart LR
    薪 --> 着火 --> 焚き火
    焚き火 -->|眺める| 癒やし
    焚き火 -->|焼く| マシュマロ`

/** 入力した Mermaid 記法をその場で描画するライブエディタ */
export function MermaidLive() {
  const dark = useDark()
  const [code, setCode] = useState(INITIAL)
  const [svg, setSvg] = useState('')
  const [error, setError] = useState('')
  const seq = useRef(0)

  useEffect(() => {
    let cancelled = false
    const timer = setTimeout(async () => {
      // mermaid は大きいので、このコンポーネントが表示されたときだけ読み込む
      const { default: mermaid } = await import('mermaid')
      mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'default' })
      try {
        await mermaid.parse(code)
        const result = await mermaid.render(`mermaid-live-${++seq.current}`, code)
        if (!cancelled) {
          setSvg(result.svg)
          setError('')
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e))
      }
    }, 300)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [code, dark])

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        rows={8}
        aria-label="Mermaid のコード"
        style={{
          width: '100%',
          padding: 12,
          fontFamily: 'var(--rp-font-family-mono)',
          fontSize: 13,
          border: '1px solid var(--rp-c-divider)',
          borderRadius: 8,
          background: 'var(--rp-c-bg-soft)',
        }}
      />
      {error && (
        <pre style={{ margin: 0, padding: 12, borderRadius: 8, color: '#c92a2a', background: 'rgba(201,42,42,0.08)', whiteSpace: 'pre-wrap', fontSize: 12 }}>
          {error}
        </pre>
      )}
      {/* mermaid が生成した SVG をそのまま差し込む */}
      <div style={{ opacity: error ? 0.4 : 1, textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  )
}
