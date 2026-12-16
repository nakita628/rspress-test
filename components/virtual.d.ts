// plugins/site-info の addRuntimeModules が生成する仮想モジュール
declare module 'virtual-build-info' {
  const info: {
    builtAt: string
    commit: string
    node: string
    rspress: string
    plugins: string[]
  }
  export default info
}
