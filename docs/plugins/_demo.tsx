import { useState } from 'react'

export default function Demo() {
  const [on, setOn] = useState(false)
  return (
    <button type="button" onClick={() => setOn(!on)}>
      {on ? '🔥 ON' : '🪵 OFF'}
    </button>
  )
}
