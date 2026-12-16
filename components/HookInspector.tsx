import { useDark, useFrontmatter, useLang, useLocation, usePage, useSite } from '@rspress/core/runtime'

/** ランタイムフックが返す値をそのまま表示する */
export function HookInspector() {
  const dark = useDark()
  const lang = useLang()
  const location = useLocation()
  const { page } = usePage()
  const { site } = useSite()
  const { frontmatter } = useFrontmatter()
  const rows: [string, unknown][] = [
    ['useDark()', dark],
    ['useLang()', lang],
    ['useLocation().pathname', location.pathname],
    ['usePage().page.title', page.title],
    ['usePage().page.routePath', page.routePath],
    ['usePage().page.toc の件数', page.toc?.length],
    ['useFrontmatter().frontmatter', frontmatter],
    ['useSite().site.title', site.title],
    ['useSite().site.base', site.base],
  ]
  return (
    <table>
      <tbody>
        {rows.map(([name, value]) => (
          <tr key={name}>
            <td>
              <code>{name}</code>
            </td>
            <td>
              <code>{JSON.stringify(value)}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
