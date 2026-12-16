import { usePackageStatus } from '../hooks/usePackageStatus'
import { ArrowRightIcon } from './Icons'

export default function PackageStatusBadge({ onNavigate }) {
  const { status, liveVersion, latencyMs, errorMsg } = usePackageStatus()

  const dotColor =
    status === 'online'
      ? 'bg-emerald-500'
      : status === 'down'
        ? 'bg-rose-500'
        : 'bg-amber-500'

  const borderTone =
    status === 'online'
      ? 'border-emerald-200/80 hover:border-emerald-300'
      : status === 'down'
        ? 'border-rose-200/90 hover:border-rose-300'
        : 'border-blue-200/70 hover:border-blue-300'

  return (
    <a
      href="/status"
      onClick={(e) => {
        if (onNavigate) {
          e.preventDefault()
          onNavigate('/status')
        }
      }}
      aria-live="polite"
      className={`group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/92 border ${borderTone} shadow-[0_2px_10px_-3px_rgba(37,99,235,0.12)] text-xs font-medium text-slate-700 hover:text-slate-900 transition-all mb-6`}
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        {status === 'online' && (
          <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        )}
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${dotColor}`} />
      </span>

      {status === 'checking' && (
        <span>
          Connecting to <strong className="font-semibold text-slate-900">npm registry</strong>…
        </span>
      )}
      {status === 'online' && (
        <span>
          <strong className="font-semibold text-emerald-700">Live Status</strong>
          <span className="text-slate-400 mx-1.5">•</span>
          <span className="font-mono text-slate-900">v{liveVersion}</span>
          {latencyMs !== null && (
            <>
              <span className="text-slate-400 mx-1.5">•</span>
              <span className="font-mono text-slate-500">{latencyMs}ms</span>
            </>
          )}
        </span>
      )}
      {status === 'down' && (
        <span>
          <strong className="font-semibold text-rose-700">Service Disruption</strong>
          {errorMsg && (
            <>
              <span className="text-slate-400 mx-1.5">•</span>
              <span className="font-mono text-rose-600">{errorMsg}</span>
            </>
          )}
        </span>
      )}

      <ArrowRightIcon className="w-3 h-3 text-slate-400 group-hover:text-slate-700 transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}
