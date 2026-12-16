import { useCallback, useEffect, useState } from 'react'
import { PACKAGE_META } from '../data/devkitData'

export const REGISTRY_ENDPOINT = `https://registry.npmjs.org/${PACKAGE_META.npmName}/latest`
export const POLL_INTERVAL_MS = 30_000
const TIMEOUT_MS = 6_000
const MAX_HISTORY = 30

export function usePackageStatus() {
  const [status, setStatus] = useState('checking') // 'checking' | 'online' | 'down'
  const [liveVersion, setLiveVersion] = useState(PACKAGE_META.version)
  const [latencyMs, setLatencyMs] = useState(null)
  const [httpCode, setHttpCode] = useState(null)
  const [errorMsg, setErrorMsg] = useState(null)
  const [lastChecked, setLastChecked] = useState(null)
  const [history, setHistory] = useState([])

  const runProbe = useCallback(async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      const checkedAt = new Date()
      setStatus('down')
      setHttpCode(null)
      setLatencyMs(null)
      setErrorMsg('Browser offline')
      setLastChecked(checkedAt)
      setHistory((prev) => [
        ...prev.slice(-(MAX_HISTORY - 1)),
        { ok: false, latency: null, code: null, error: 'Browser offline', at: checkedAt },
      ])
      return
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS)
    const start = performance.now()

    try {
      const res = await fetch(REGISTRY_ENDPOINT, {
        method: 'GET',
        cache: 'no-store',
        signal: controller.signal,
      })
      const elapsed = Math.round(performance.now() - start)
      const checkedAt = new Date()
      setLatencyMs(elapsed)
      setHttpCode(res.status)
      setLastChecked(checkedAt)

      if (!res.ok) {
        const msg = `HTTP ${res.status}`
        setStatus('down')
        setErrorMsg(msg)
        setHistory((prev) => [
          ...prev.slice(-(MAX_HISTORY - 1)),
          { ok: false, latency: elapsed, code: res.status, error: msg, at: checkedAt },
        ])
        return
      }

      const data = await res.json()
      if (data?.version) {
        setLiveVersion(data.version)
      }
      setErrorMsg(null)
      setStatus('online')
      setHistory((prev) => [
        ...prev.slice(-(MAX_HISTORY - 1)),
        { ok: true, latency: elapsed, code: res.status, error: null, at: checkedAt },
      ])
    } catch (err) {
      const elapsed = Math.round(performance.now() - start)
      const checkedAt = new Date()
      const msg = err?.name === 'AbortError' ? 'Timeout' : 'Unreachable'
      setLatencyMs(elapsed)
      setHttpCode(null)
      setLastChecked(checkedAt)
      setStatus('down')
      setErrorMsg(msg)
      setHistory((prev) => [
        ...prev.slice(-(MAX_HISTORY - 1)),
        { ok: false, latency: elapsed, code: null, error: msg, at: checkedAt },
      ])
    } finally {
      clearTimeout(timeoutId)
    }
  }, [])

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      runProbe()
    }, 0)

    const interval = setInterval(runProbe, POLL_INTERVAL_MS)

    const handleOnline = () => runProbe()
    const handleOffline = () => runProbe()
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        runProbe()
      }
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      clearTimeout(initialTimer)
      clearInterval(interval)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [runProbe])

  return {
    status,
    liveVersion,
    latencyMs,
    httpCode,
    errorMsg,
    lastChecked,
    history,
    maxHistory: MAX_HISTORY,
  }
}
