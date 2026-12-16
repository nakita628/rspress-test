import { useLocation } from '@rspress/core/runtime'

declare const __BUILD_TIME__: string

// globalUIComponents に登録するコンポーネントは default export が必須
export default function Toast({ message }: { message: string }) {
  const { pathname } = useLocation()
  return (
    <div className="hello-toast" title={`built at ${__BUILD_TIME__}`}>
      {message} <code>{pathname}</code>
    </div>
  )
}
