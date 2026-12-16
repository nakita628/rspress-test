import path from 'node:path'
import { defineConfig } from '@rspress/core'
import { transformerCompatibleMetaHighlight } from '@rspress/core/shiki-transformers'
import { pluginClientRedirects } from '@rspress/plugin-client-redirects'
import { pluginRss } from '@rspress/plugin-rss'
import { pluginTypeDoc } from '@rspress/plugin-typedoc'
import { pluginPlayground } from '@rspress/plugin-playground'
import { pluginPreview } from '@rspress/plugin-preview'
import { pluginTwoslash } from '@rspress/plugin-twoslash'
import fileTree from 'rspress-plugin-file-tree'
import katex from 'rspress-plugin-katex'
import mermaid from 'rspress-plugin-mermaid'
import readingTime from 'rspress-plugin-reading-time'
import { pluginAutoEmbed } from './plugins/auto-embed/index.ts'
import { pluginHello } from './plugins/hello/index.ts'
import { pluginSiteInfo } from './plugins/site-info/index.ts'

const base = process.env.BASE_PATH ? `${process.env.BASE_PATH.replace(/\/$/, '')}/` : '/'
const siteOrigin = process.env.SITE_ORIGIN || 'https://example.com'

/**
 * rspress-plugin-katex 1.0.1 の回避策:
 * `$$ ... $$` ブロックは <pre><code class="language-math"> になり、rehype-katex より先に
 * 走る Shiki が「math という言語は無い」とエラーにする。先に <div class="math"> へ変換しておく。
 */
function remarkMathBlock() {
  const walk = (node: any) => {
    if (node.type === 'math') {
      node.data = { hName: 'div', hProperties: { className: ['math', 'math-display'] }, hChildren: [{ type: 'text', value: node.value }] }
    }
    node.children?.forEach(walk)
  }
  return walk
}

export default defineConfig({
  root: 'docs',
  title: 'Rspress Test',
  description: 'Rspress を最小構成から試すサンドボックス',
  lang: 'ja',
  // GitHub Pages では https://<user>.github.io/<repo>/ 配下になるので、CI から環境変数で渡す。
  // ローカルでは未設定なので '/' のまま動く。
  base,
  // sitemap.xml / llms.txt (組み込み機能) を絶対 URL にするためのオリジン
  siteOrigin,
  icon: '/favicon.svg',
  logoText: '🔥 Rspress Test',
  head: [['meta', { property: 'og:type', content: 'website' }]],
  // コードブロックの中身も検索対象にする
  search: { codeBlocks: true },
  markdown: {
    showLineNumbers: true,
    // ```ts {1,3-4} 形式の行ハイライトを有効にする
    shiki: { transformers: [transformerCompatibleMetaHighlight()] },
    remarkPlugins: [remarkMathBlock],
  },
  themeConfig: {
    // Git の最終コミット日時を表示 (CI では fetch-depth: 0 が必要)
    lastUpdated: true,
    editLink: { docRepoBaseUrl: 'https://github.com/nakita628/rspress-test/tree/main/docs' },
    footer: { message: 'Built with Rspress 🔥' },
    socialLinks: [{ icon: 'github', mode: 'link', content: 'https://github.com/web-infra-dev/rspress' }],
  },
  plugins: [
    katex(),
    // --- 公式プラグイン ---
    pluginPreview(),
    pluginPlayground(),
    pluginTwoslash(),
    pluginRss({
      siteUrl: `${siteOrigin}${base}`,
      feed: {
        id: 'blog',
        // 一覧ページ (/blog/) は date が無く、含めると feed 生成が落ちるので除外する
        test: ({ routePath }) => routePath.startsWith('/blog/') && routePath !== '/blog/',
        title: 'Rspress Test Blog',
        language: 'ja',
      },
    }),
    pluginClientRedirects({
      // from は pathname (base を除いたもの) に対する正規表現で、一致した部分が to に置き換わる。
      // - アンカー無しの '/mermaid' は '/plugins/mermaid' 自身にも一致して無限ループになる
      // - 置き換え後は location.replace にそのまま渡されるので、to には base を自分で付ける
      redirects: [
        { from: '^/go/mermaid$', to: `${base}plugins/mermaid` },
        { from: '^/go/slides$', to: `${base}slides/` },
        { from: '^/go/fire$', to: `${base}lab/bonfire` },
      ],
    }),
    // lib/takibi.ts の TSDoc から docs/api/ を生成する
    pluginTypeDoc({ entryPoints: [path.join(import.meta.dirname, 'lib', 'takibi.ts')] }),
    // --- コミュニティプラグイン ---
    mermaid(),
    fileTree(),
    // 対応ロケールは en-US / zh-CN のみ (ja-JP を渡すと SSG が落ちる)
    readingTime(),
    // --- 自作プラグイン ---
    pluginHello({ message: 'Hello from my plugin 👋' }),
    pluginSiteInfo(),
    pluginAutoEmbed(),
  ],
})
