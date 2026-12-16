import path from 'node:path'
import type { RspressPlugin } from '@rspress/core'

/**
 * 自作プラグインのサンプル。
 * - globalUIComponents: 全ページに常駐するコンポーネントを注入
 * - globalStyles: グローバル CSS を注入 (ブランドカラー変更)
 * - builderConfig: Rsbuild の define でビルド時定数を注入
 * - addPages: ファイルを置かずにページを追加
 * - afterBuild: ビルド後フック
 */
export function pluginHello(options: { message: string }): RspressPlugin {
  return {
    name: 'plugin-hello',
    globalUIComponents: [[path.join(import.meta.dirname, 'Toast.tsx'), { message: options.message }]],
    globalStyles: path.join(import.meta.dirname, 'global.css'),
    builderConfig: {
      source: {
        define: {
          __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
        },
      },
    },
    addPages() {
      return [
        {
          routePath: '/plugins/generated',
          content: [
            '# プラグインが生成したページ',
            '',
            'このページは `docs/` 配下にファイルがありません。',
            '`plugin-hello` の `addPages` フックが生成しています。',
          ].join('\n'),
        },
      ]
    },
    afterBuild(config, isProd) {
      console.log(`[plugin-hello] afterBuild: title="${config.title}" isProd=${isProd}`)
    },
  }
}
