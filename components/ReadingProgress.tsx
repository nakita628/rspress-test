import { useEffect, useState } from 'react'

/** ページのスクロール量を画面最上部のバーで表示する */
export function ReadingProgress() {
  const [ratio, setRatio] = useState(0)
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setRatio(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1000,
        height: 3,
        width: `${ratio * 100}%`,
        background: 'var(--rp-c-brand)',
        transition: 'width 80ms linear',
      }}
    />
  )
}
