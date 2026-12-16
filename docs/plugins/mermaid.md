# Mermaid

[`rspress-plugin-mermaid`](https://github.com/rstackjs/rspress-plugins/tree/main/packages/rspress-plugin-mermaid) を使うと、`mermaid` コードブロックが図として描画されます。

## フローチャート

```mermaid
flowchart LR
    A[Markdown / MDX] --> B(Rspress)
    B --> C{出力}
    C -->|SSG| D[HTML]
    C -->|SSG-MD| E[llms.txt / .md]
```

## シーケンス図

```mermaid
sequenceDiagram
    participant U as User
    participant R as Rspress
    participant B as Rsbuild
    U->>R: rspress build
    R->>B: bundle
    B-->>R: assets
    R-->>U: doc_build/
```

## ER 図

```mermaid
erDiagram
    USER ||--o{ POST : writes
    POST ||--o{ COMMENT : has
    USER {
        int id PK
        string name
    }
    POST {
        int id PK
        int userId FK
        string title
    }
```

## ガントチャート

```mermaid
gantt
    title 検証スケジュール
    dateFormat YYYY-MM-DD
    section 構築
    最小構成     :done, a1, 2026-12-16, 1d
    プラグイン   :active, a2, after a1, 2d
```
