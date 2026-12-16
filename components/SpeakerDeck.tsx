type Props = {
  /** Speaker Deck の player ID (oEmbed の iframe src `/player/<id>` の部分) */
  id: string
  title: string
  /** スライドの縦横比。既定は 16:9 */
  ratio?: number
  /** 最初に表示するスライド番号 (1 始まり) */
  slide?: number
}

/** Speaker Deck のスライドをレスポンシブな iframe で埋め込む */
export function SpeakerDeck({ id, title, ratio = 16 / 9, slide }: Props) {
  const src = `https://speakerdeck.com/player/${id}${slide ? `?slide=${slide}` : ''}`
  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      allowFullScreen
      style={{
        width: '100%',
        aspectRatio: String(ratio),
        border: 0,
        borderRadius: 8,
        margin: '16px 0',
        background: 'transparent',
      }}
    />
  )
}
