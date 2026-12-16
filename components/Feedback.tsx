import { useLocation } from '@rspress/core/runtime'
import { useEffect, useState } from 'react'

type Vote = 'up' | 'down'

/** 各ドキュメント末尾の「役に立った?」。結果は localStorage に保存するだけ */
export function Feedback() {
  const { pathname } = useLocation()
  const key = `feedback:${pathname}`
  const [vote, setVote] = useState<Vote | null>(null)

  useEffect(() => {
    setVote(localStorage.getItem(key) as Vote | null)
  }, [key])

  const choose = (v: Vote) => {
    localStorage.setItem(key, v)
    setVote(v)
  }
  const button = (v: Vote, label: string) => (
    <button
      type="button"
      onClick={() => choose(v)}
      aria-pressed={vote === v}
      style={{
        padding: '4px 12px',
        borderRadius: 999,
        border: '1px solid var(--rp-c-divider)',
        background: vote === v ? 'var(--rp-c-brand)' : 'transparent',
        color: vote === v ? '#fff' : 'inherit',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  )
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '32px 0 8px', fontSize: 14 }}>
      <span>このページは役に立ちましたか?</span>
      {button('up', '👍 はい')}
      {button('down', '👎 いいえ')}
      {vote && <span style={{ opacity: 0.7 }}>ありがとうございます (このブラウザに保存しました)</span>}
    </div>
  )
}
