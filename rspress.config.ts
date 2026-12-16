import { defineConfig } from '@rspress/core'
import { pluginPlayground } from '@rspress/plugin-playground'
import { pluginPreview } from '@rspress/plugin-preview'
import { pluginTwoslash } from '@rspress/plugin-twoslash'
import fileTree from 'rspress-plugin-file-tree'
import katex from 'rspress-plugin-katex'
import mermaid from 'rspress-plugin-mermaid'
import readingTime from 'rspress-plugin-reading-time'
import { pluginHello } from './plugins/hello/index.ts'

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
  base: process.env.BASE_PATH ? `${process.env.BASE_PATH.replace(/\/$/, '')}/` : '/',
  // sitemap.xml / llms.txt (組み込み機能) を絶対 URL にするためのオリジン
  siteOrigin: process.env.SITE_ORIGIN || 'https://example.com',
  markdown: {
    showLineNumbers: true,
    remarkPlugins: [remarkMathBlock],
  },
  themeConfig: {
    socialLinks: [{ icon: 'github', mode: 'link', content: 'https://github.com/web-infra-dev/rspress' }],
  },
  plugins: [
    katex(),
    // --- 公式プラグイン ---
    pluginPreview(),
    pluginPlayground(),
    pluginTwoslash(),
    // --- コミュニティプラグイン ---
    mermaid(),
    fileTree(),
    // 対応ロケールは en-US / zh-CN のみ (ja-JP を渡すと SSG が落ちる)
    readingTime(),
    // --- 自作プラグイン ---
    pluginHello({ message: 'Hello from my plugin 👋' }),
  ],
})
