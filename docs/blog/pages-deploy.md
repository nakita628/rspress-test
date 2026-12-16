---
title: GitHub Pages では base を環境変数で渡す
date: 2026-12-16 11:00:00
description: actions/configure-pages の出力を BASE_PATH として渡し、リポジトリ名のハードコードを避ける。
---

# GitHub Pages では base を環境変数で渡す

Pages は `https://<user>.github.io/<repo>/` というサブパスで公開されます。
`actions/configure-pages` の出力 `base_path` と `origin` をビルドに渡せば、設定にリポジトリ名を書かずに済みます。

```yaml
- run: pnpm build
  env:
    SITE_ORIGIN: ${{ steps.pages.outputs.origin }}
    BASE_PATH: ${{ steps.pages.outputs.base_path }}
```
