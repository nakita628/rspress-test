# Mermaid ギャラリー

Mermaid 12 で描ける図をひととおり並べました。

## 円グラフ

```mermaid
pie title 焚き火の楽しみ
    "眺める" : 50
    "料理" : 30
    "薪割り" : 20
```

## マインドマップ

```mermaid
mindmap
  root((Rspress))
    Markdown
      MDX
      Shiki
    ビルド
      Rsbuild
      SSG
      SSG-MD
    プラグイン
      公式
      コミュニティ
      自作
```

## Git グラフ

```mermaid
gitGraph
    commit id: "first commit"
    branch feature/slides
    commit id: "SpeakerDeck"
    checkout main
    commit id: "Pages deploy"
    merge feature/slides
    commit id: "lab"
```

## 状態遷移図

```mermaid
stateDiagram-v2
    [*] --> 薪
    薪 --> 着火
    着火 --> 燃焼
    燃焼 --> 熾火 : 薪が減る
    熾火 --> 燃焼 : 薪を足す
    熾火 --> [*] : 消火
```

## クラス図

```mermaid
classDiagram
    class RspressPlugin {
        +string name
        +addPages()
        +extendPageData()
        +addRuntimeModules()
    }
    class PluginHello
    class PluginSiteInfo
    RspressPlugin <|.. PluginHello
    RspressPlugin <|.. PluginSiteInfo
```

## ユーザージャーニー

```mermaid
journey
    title ドキュメントを公開するまで
    section 構築
      インストール: 5: 自分
      プラグイン追加: 3: 自分
    section 公開
      ワークフロー作成: 4: 自分
      デプロイ: 5: 自分, GitHub
```

## タイムライン

```mermaid
timeline
    title スライドの公開日
    2023 : Express + Prisma API開発
    2025 : Hono Takibi
         : npmライブラリ自作
```

## 四象限チャート

```mermaid
quadrantChart
    title プラグインの導入コストと効果
    x-axis 導入が楽 --> 導入が大変
    y-axis 効果小 --> 効果大
    quadrant-1 検討
    quadrant-2 すぐ入れる
    quadrant-3 好みで
    quadrant-4 見送り
    Mermaid: [0.2, 0.85]
    Twoslash: [0.45, 0.7]
    Playground: [0.6, 0.5]
    KaTeX: [0.35, 0.4]
```

## XY チャート

```mermaid
xychart-beta
    title "バンドルサイズ (MB)"
    x-axis ["最小構成", "プラグイン追加後"]
    y-axis "MB" 0 --> 8
    bar [0.63, 7.38]
```

## サンキー図

```mermaid
sankey-beta
Markdown,Rspress,10
MDX,Rspress,6
Rspress,HTML,10
Rspress,llms.txt,6
```

## カンバン

```mermaid
kanban
  Todo
    [i18n を試す]
  進行中
    [ラボを増やす]
  完了
    [最小構成]
    [Pages 公開]
```
