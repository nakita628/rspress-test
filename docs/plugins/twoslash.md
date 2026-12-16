# Twoslash

[`@rspress/plugin-twoslash`](https://rspress.rs/plugin/official-plugins/twoslash) は `twoslash` を付けた TypeScript コードブロックに型情報を埋め込みます。

## 型の抽出

```ts twoslash
const user = { id: 1, name: 'takibi' }
//    ^?
```

## 補完

```ts twoslash
// @noErrors
console.e
//       ^|
```

## エラー表示

```ts twoslash
// @noErrorValidation
const str: string = 1
```
