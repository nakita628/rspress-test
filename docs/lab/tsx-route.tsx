import { useState } from 'react'

export const frontmatter = { title: 'TSX で書いたページ' }

// docs/ 配下の .tsx は、default export がそのままページになる
export default function TsxRoute() {
  const [hue, setHue] = useState(20)
  return (
    <div>
      <h1>TSX で書いたページ</h1>
      <p>このページは Markdown ではなく、React コンポーネントだけで書かれています。</p>
      <input type="range" min={0} max={360} value={hue} onChange={(e) => setHue(Number(e.target.value))} aria-label="色相" />
      <div
        style={{
          marginTop: 16,
          height: 120,
          borderRadius: 12,
          background: `linear-gradient(135deg, hsl(${hue} 90% 55%), hsl(${(hue + 60) % 360} 90% 55%))`,
        }}
      />
      <p>
        <code>hue = {hue}</code>
      </p>
    </div>
  )
}
