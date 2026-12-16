import { Layout as BasicLayout } from '@rspress/core/theme-original'
import { Bonfire } from '../components/Bonfire'
import { Feedback } from '../components/Feedback'
import { ReadingProgress } from '../components/ReadingProgress'

// テーマを eject せず、Layout のスロットに差し込むだけのカスタムテーマ
function Layout() {
  return (
    <BasicLayout
      top={<ReadingProgress />}
      beforeDocFooter={<Feedback />}
      afterFeatures={
        <div style={{ maxWidth: 1152, margin: '0 auto 48px', padding: '0 24px' }}>
          <Bonfire height={260} />
        </div>
      }
    />
  )
}

export { Layout }
export * from '@rspress/core/theme-original'
