import { usePages, withBase } from '@rspress/core/runtime'
import { Link } from '@rspress/core/theme'

/** /blog/ 配下のページを frontmatter の date で新しい順に並べる */
export function BlogList() {
  const { pages } = usePages()
  const posts = pages
    .filter((p) => p.routePath.startsWith('/blog/') && p.routePath !== '/blog/')
    .map((p) => ({ ...p, date: String(p.frontmatter?.date ?? '') }))
    .sort((a, b) => b.date.localeCompare(a.date))
  return (
    <>
      {/* RSS はページではないので、base を自分で付けた通常のリンクにする */}
      <a href={withBase('/rss/blog.xml')}>📡 RSS フィード</a>
      <ul style={{ listStyle: 'none', padding: 0 }}>
      {posts.map((p) => (
        <li key={p.routePath} style={{ padding: '12px 0', borderBottom: '1px solid var(--rp-c-divider)' }}>
          <time style={{ opacity: 0.7, fontSize: 13 }}>{p.date.slice(0, 10)}</time>
          <div>
            <Link href={p.routePath}>{p.title}</Link>
          </div>
          {typeof p.frontmatter?.description === 'string' && (
            <div style={{ fontSize: 14, opacity: 0.8 }}>{p.frontmatter.description}</div>
          )}
        </li>
      ))}
      </ul>
    </>
  )
}
