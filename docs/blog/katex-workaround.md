---
title: KaTeX の $$ ブロックでビルドが落ちる
date: 2026-12-16 10:00:00
description: Shiki が math を言語として解釈してしまう問題と、remark プラグインでの回避策。
---

# KaTeX の `$$` ブロックでビルドが落ちる

`rspress-plugin-katex` 1.0.1 で `$$ ... $$` を書くと `ShikiError: Language math is not included` になります。
`remark-math` が出力する `<pre><code class="language-math">` を、`rehype-katex` より先に Shiki が処理するためです。

`math` ノードを先に `<div class="math math-display">` に変換する小さな remark プラグインで回避できました。実物は [KaTeX のページ](/plugins/katex) にあります。
