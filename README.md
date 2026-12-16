# rspress-test

[Rspress](https://rspress.rs/) 2.x を最小構成から立ち上げ、プラグインを試すサンドボックス。

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # doc_build/ に出力
pnpm preview
pnpm typecheck
```

## 最小構成

本当に必要なのは次の 2 つだけ (設定ファイル無しでも `docs/` を読んでビルドできる)。

- `package.json` + `@rspress/core`
- `docs/index.md`

`pnpm-workspace.yaml` は、親ディレクトリの pnpm workspace に巻き込まれないようにするためのもの。

## 試したもの

| 種類 | 名前 | ページ | メモ |
| - | - | - | - |
| 組み込み | コンテナ / コードブロック / GFM | `/guide/markdown` | `filename=`、`[!code highlight]`、`lineNumbers` |
| 組み込み | Badge / Tabs / Steps / PackageManagerTabs | `/guide/components` | `@rspress/core/theme` から import |
| 組み込み | `sitemap.xml` / `llms.txt` / `*.md` (SSG-MD) | – | 2.1 以降はプラグイン不要。`siteOrigin` で絶対 URL に |
| コミュニティ | `rspress-plugin-mermaid` | `/plugins/mermaid` | Mermaid 12。クライアント側で描画 |
| コミュニティ | `rspress-plugin-katex` | `/plugins/katex` | `$$` ブロックは要回避策 (下記) |
| コミュニティ | `rspress-plugin-file-tree` | `/plugins/file-tree` | `tree` コードブロック |
| コミュニティ | `rspress-plugin-reading-time` | 全ページ | ロケールは en-US / zh-CN のみ |
| 公式 | `@rspress/plugin-preview` | `/plugins/preview` | `.mdx` のみ |
| 公式 | `@rspress/plugin-playground` | `/plugins/playground` | Monaco を積むのでバンドルが大きくなる |
| 公式 | `@rspress/plugin-twoslash` | `/plugins/twoslash` | TypeScript 5.5–6 が必要 (7 は不可) |
| 自作 | `plugins/hello` | `/plugins/custom` | `globalUIComponents` / `globalStyles` / `builderConfig` / `addPages` / `afterBuild` |
| 自作 | `components/SpeakerDeck.tsx` | `/slides/` | Speaker Deck の埋め込み。`id` は oEmbed (`https://speakerdeck.com/oembed.json?url=<スライドURL>`) の `/player/<id>` |

## ハマりどころ

- **KaTeX の `$$` ブロックでビルドが落ちる**: `ShikiError: Language math is not included`。
  rehype-katex より先に Shiki が `language-math` を処理するため。`rspress.config.ts` の
  `remarkMathBlock` で回避している。` ```math ` フェンスとインライン `$...$` はそのまま動く。
- **reading-time に `defaultLocale: 'ja-JP'` を渡すと SSG が落ちる**: 対応は en-US / zh-CN のみ。
- **TypeScript 7 だと twoslash の peer を満たさない**: `typescript@^6` に固定。

## GitHub Pages へのデプロイ

`.github/workflows/deploy.yml` が `main` への push (または手動実行) でビルドして公開する。

1. リポジトリの Settings → Pages → Source を **GitHub Actions** にする (初回のみ)
2. `main` に push
3. `https://<user>.github.io/<repo>/` で公開される

Pages はサブパス配下になるため、ワークフローが `BASE_PATH` / `SITE_ORIGIN` を渡し、
`rspress.config.ts` の `base` / `siteOrigin` に反映している。ローカルでは未設定なので `/` のまま。

```sh
# Pages と同じ条件でローカル確認
SITE_ORIGIN=https://<user>.github.io BASE_PATH=/<repo> pnpm build && pnpm preview
```
