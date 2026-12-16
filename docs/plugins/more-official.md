# RSS / リダイレクト / TypeDoc

画面に見えにくい公式プラグインのまとめです。

## @rspress/plugin-rss

`/blog/` 配下のページから RSS を生成します。frontmatter に `date` が必要です。

- 出力: `/rss/blog.xml`
- 対象ページ: [ブログ](/blog/) (RSS へのリンクもここにあります)

## @rspress/plugin-client-redirects

クライアント側でリダイレクトします。次の URL を開くと転送されます。実在しないページへのリンクはビルド時のデッドリンク検出で弾かれるので、ここではリンクにしていません。

| from | to |
| - | - |
| `/go/mermaid` | `/plugins/mermaid` |
| `/go/slides` | `/slides/` |
| `/go/fire` | `/lab/bonfire` |

## @rspress/plugin-typedoc

`lib/takibi.ts` の TSDoc コメントから [API リファレンス](/api/) を生成します。`docs/api/` はビルド時に生成されるので Git には入れていません。

```ts file="<root>/lib/takibi.ts"
```
