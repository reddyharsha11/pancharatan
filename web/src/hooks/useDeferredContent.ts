import { useEffect, useState } from 'react'

/** Brief skeleton while filters / lists update */
export function useDeferredContent(deps: unknown[], delayMs = 220) {
  const [ready, setReady] = useState(true)

  useEffect(() => {
    setReady(false)
    const t = window.setTimeout(() => setReady(true), delayMs)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ready
}
