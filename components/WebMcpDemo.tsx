import { useWebMcp } from '@rspress/core/runtime'
import { useEffect, useState } from 'react'

const roll = (sides: number) => 1 + Math.floor(Math.random() * sides)

/** ブラウザのエージェントに「サイコロを振る」ツールを公開する */
export function WebMcpDemo() {
  const [supported, setSupported] = useState<boolean | null>(null)
  const [log, setLog] = useState<string[]>([])

  const execute = (input: { sides?: number }) => {
    const sides = Number.isInteger(input?.sides) && input.sides! >= 2 ? input.sides! : 6
    const result = roll(sides)
    setLog((l) => [`d${sides} → ${result}`, ...l].slice(0, 5))
    return { sides, result }
  }

  useWebMcp({
    name: 'rspress_test_roll_dice',
    description: 'サイコロを振って結果を返す',
    inputSchema: {
      type: 'object',
      properties: { sides: { type: 'integer', minimum: 2, description: '面の数 (既定 6)' } },
      additionalProperties: false,
    },
    execute,
  })

  useEffect(() => setSupported('modelContext' in navigator), [])

  return (
    <div style={{ border: '1px solid var(--rp-c-divider)', borderRadius: 8, padding: 16 }}>
      <p>
        このブラウザの WebMCP 対応:{' '}
        <strong>{supported === null ? '確認中…' : supported ? '対応 ✅' : '未対応 (ツールは登録されません)'}</strong>
      </p>
      <button type="button" onClick={() => execute({ sides: 20 })}>
        🎲 エージェントの代わりに d20 を振る
      </button>
      <ul>
        {log.map((line, i) => (
          <li key={`${i}-${line}`}>{line}</li>
        ))}
      </ul>
    </div>
  )
}
