import type { RspressPlugin } from '@rspress/core'

type Node = { type: string; url?: string; value?: string; children?: Node[]; data?: Record<string, unknown> }

/** URL から埋め込み用の iframe src を求める。対応していなければ undefined */
function toEmbedSrc(url: string): string | undefined {
  const youtube = url.match(/^https:\/\/(?:www\.youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/)
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}`
  const speakerDeck = url.match(/^https:\/\/speakerdeck\.com\/player\/([a-f0-9]{32})/)
  if (speakerDeck) return `https://speakerdeck.com/player/${speakerDeck[1]}`
  return undefined
}

/** 「URL だけの段落」を iframe に置き換える remark プラグイン */
function remarkAutoEmbed() {
  const walk = (node: Node) => {
    const link = node.type === 'paragraph' && node.children?.length === 1 ? node.children[0] : undefined
    // 文中のリンクは対象外。リンク文字列が URL そのもの (= 生の URL) のときだけ埋め込む
    if (link?.type === 'link' && link.url && link.children?.[0]?.value === link.url) {
      const src = toEmbedSrc(link.url)
      if (src) {
        node.data = {
          hName: 'iframe',
          hProperties: {
            src,
            title: '埋め込みコンテンツ',
            loading: 'lazy',
            allowFullScreen: true,
            style: 'width:100%;aspect-ratio:16/9;border:0;border-radius:8px;margin:16px 0',
          },
          hChildren: [],
        }
      }
    }
    node.children?.forEach(walk)
  }
  return walk
}

export function pluginAutoEmbed(): RspressPlugin {
  return {
    name: 'plugin-auto-embed',
    markdown: { remarkPlugins: [remarkAutoEmbed] },
  }
}
