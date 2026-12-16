import { usePages } from '@rspress/core/runtime'
import buildInfo from 'virtual-build-info'

/** ビルド時に集めた情報 (plugins/site-info) を表示するダッシュボード */
export function SiteStats() {
  const { pages } = usePages()
  const rows = pages
    // charCount は plugins/site-info が extendPageData で足したフィールド
    .map((p) => ({ routePath: p.routePath, title: p.title, chars: (p as typeof p & { charCount?: number }).charCount ?? 0 }))
    .sort((a, b) => b.chars - a.chars)
  const max = Math.max(1, ...rows.map((r) => r.chars))
  const total = rows.reduce((sum, r) => sum + r.chars, 0)

  return (
    <div>
      <ul>
        <li>ページ数: {rows.length}</li>
        <li>総文字数: {total.toLocaleString()}</li>
        <li>ビルド日時: {buildInfo.builtAt}</li>
        <li>コミット: {buildInfo.commit}</li>
        <li>Node.js: {buildInfo.node} / Rspress: {buildInfo.rspress}</li>
        <li>有効なプラグイン: {buildInfo.plugins.join(', ')}</li>
      </ul>
      <table>
        <thead>
          <tr>
            <th>ページ</th>
            <th>文字数</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.routePath}>
              <td>
                {r.title || '(無題)'} <code>{r.routePath}</code>
              </td>
              <td style={{ minWidth: 220 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: `${(r.chars / max) * 140}px`, height: 8, borderRadius: 4, background: 'var(--rp-c-brand)' }} />
                  {r.chars.toLocaleString()}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
