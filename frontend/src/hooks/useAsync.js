import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage } from '../utils/errors'

// Runs an async function on mount and tracks loading / error / data.
// Call `reload()` to fetch again (for the "Try again" button).
export default function useAsync(asyncFn) {
  const [state, setState] = useState({ data: null, loading: true, error: '' })
  const [tick, setTick] = useState(0)

  useEffect(() => {
    let cancelled = false
    asyncFn()
      .then((data) => { if (!cancelled) setState({ data, loading: false, error: '' }) })
      .catch((err) => { if (!cancelled) setState({ data: null, loading: false, error: getErrorMessage(err) }) })
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick])

  const reload = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: '' }))
    setTick((t) => t + 1)
  }, [])

  return { ...state, reload }
}
