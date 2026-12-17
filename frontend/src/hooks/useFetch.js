import { useCallback, useEffect, useState } from 'react'

/** Loads data when `key` changes, cancelling requests that are no longer wanted. */
export function useFetch(request, key = '') {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({ id: null, data: null, error: null })
  const id = `${key}:${attempt}`

  useEffect(() => {
    const controller = new AbortController()
    request({ signal: controller.signal })
      .then((data) => setState({ id, data, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ id, data: null, error })
      })
    return () => controller.abort()
    // `request` is often an inline function; `id` is what identifies the data.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  const setData = useCallback(
    (update) =>
      setState((s) => ({ ...s, data: typeof update === 'function' ? update(s.data) : update })),
    [],
  )
  const current = state.id === id
  return {
    data: current ? state.data : null,
    error: current ? state.error : null,
    loading: !current,
    retry,
    setData,
  }
}
