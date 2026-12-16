---
title: URL の自動埋め込み
---

# URL の自動埋め込み

自作の remark プラグイン `plugins/auto-embed` が、**URL だけの段落**を iframe に置き換えます。コンポーネントの import が要らないので `.md` でも使えます。

## YouTube

```md
https://www.youtube.com/watch?v=jNQXAC9IVRw
```

https://www.youtube.com/watch?v=jNQXAC9IVRw

## Speaker Deck

```md
https://speakerdeck.com/player/768086ea412348458c22c8d1bebdd591
```

https://speakerdeck.com/player/768086ea412348458c22c8d1bebdd591

## 文中の URL はそのまま

文の途中にある https://www.youtube.com/watch?v=jNQXAC9IVRw はリンクのままです。

## 仕組み

```ts file="<root>/plugins/auto-embed/index.ts"
```
