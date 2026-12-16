---
title: Rspress は設定ファイル無しで動く
date: 2026-12-16 09:00:00
description: package.json と docs/index.md の 2 ファイルだけでビルドできた話。
---

# Rspress は設定ファイル無しで動く

`@rspress/core` を入れて `docs/index.md` を置くだけで `rspress build` が通ります。
この時点で `sitemap.xml`、`llms.txt`、各ページの `.md` 版まで出力されます。

```sh
pnpm add -D @rspress/core
mkdir docs && echo '# Hello' > docs/index.md
pnpm rspress build
```
