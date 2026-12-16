import { execSync } from 'node:child_process'
import { createRequire } from 'node:module'
import type { RspressPlugin } from '@rspress/core'

/**
 * ビルド時の情報を集めて、ランタイムから import できる仮想モジュールにするプラグイン。
 * - extendPageData: 各ページの文字数を数えて pageData に載せる (usePages / usePage から読める)
 * - addRuntimeModules: `virtual-build-info` を生成する
 *
 * addRuntimeModules は extendPageData より先に呼ばれるので、ページ単位の値は仮想モジュールに入れられない。
 */
export function pluginSiteInfo(): RspressPlugin {
  const git = (cmd: string) => {
    try {
      return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
    } catch {
      return 'unknown'
    }
  }
  return {
    name: 'plugin-site-info',
    extendPageData(pageData) {
      // 空白を除いた文字数。日本語は単語で区切れないので文字数で数える
      ;(pageData as typeof pageData & { charCount: number }).charCount = pageData.content.replace(/\s/g, '').length
    },
    addRuntimeModules(config) {
      const require = createRequire(import.meta.url)
      const info = {
        builtAt: new Date().toISOString(),
        commit: git('git rev-parse --short HEAD'),
        node: process.version,
        rspress: require('@rspress/core/package.json').version as string,
        plugins: (config.plugins ?? []).flat().map((p) => (p as RspressPlugin).name),
      }
      return { 'virtual-build-info': `export default ${JSON.stringify(info)}` }
    },
  }
}
