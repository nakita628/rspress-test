# Markdown 機能

プラグイン無しで使える組み込み機能です。

## コンテナ

:::tip
`:::tip` で書いたヒント
:::

:::warning 注意
タイトル付きの警告
:::

:::details 折りたたみ
クリックで開きます。
:::

> [!NOTE]
> GitHub 形式のアラートも使えます。

## コードブロック

```ts filename="index.ts"
export const greeting = 'Hello' // [!code highlight]
console.log('removed') // [!code --]
console.log('added') // [!code ++]
```

```json title="package.json" lineNumbers
{
  "scripts": {
    "dev": "rspress dev"
  }
}
```

## テーブル / GFM

| 機能 | 対応 |
| - | :-: |
| テーブル | ✅ |
| ~~打ち消し~~ | ✅ |
| タスクリスト | ✅ |

- [x] 環境構築
- [ ] デプロイ
