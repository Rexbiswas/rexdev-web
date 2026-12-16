import { PACKAGE_META } from '../data/devkitData'
import {
  POLL_INTERVAL_MS,
  REGISTRY_ENDPOINT,
  usePackageStatus,
} from '../hooks/usePackageStatus'
import { ArrowRightIcon, CheckIcon, GitHubIcon, ShieldIcon } from './Icons'

export default function StatusPage({ onNavigate }) {
  const {
    status,
    liveVersion,
    latencyMs,
    httpCode,
    errorMsg,
    lastChecked,
    history,
    maxHistory,
  } = usePackageStatus()

  const successCount = history.filter((h) => h.ok).length
  const sessionUptime =
    history.length > 0 ? `${Math.round((successCount / history.length) * 100)}%` : '—'

  const validLatencies = history.filter((h) => typeof h.latency === 'number').map((h) => h.latency)
  const avgLatency =
    validLatencies.length > 0
      ? `${Math.round(validLatencies.reduce((a, b) => a + b, 0) / validLatencies.length)} ms`
      : '—'

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
          <a
            href="/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault()
                onNavigate('/')
              }
            }}
            className="hover:text-slate-900 transition-colors"
          >
            Home
          </a>
          <span>/</span>
          <span className="text-slate-900 font-medium">System Status</span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200/80">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Rex DevKit Live Status
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Real-time availability and response telemetry for{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                {PACKAGE_META.npmName}
              </code>
              . Auto-checks every {POLL_INTERVAL_MS / 1000}s.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PACKAGE_META.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-300 transition-colors"
            >
              <span>npm Package</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </a>
            <a
              href={PACKAGE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-300 transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Cloudflare-style Global Status Banner */}
        <div
          className={`mt-8 rounded-3xl p-6 sm:p-8 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            status === 'online'
              ? 'bg-gradient-to-r from-emerald-50/90 via-white to-blue-50/60 border-emerald-200/90'
              : status === 'down'
                ? 'bg-gradient-to-r from-rose-50/90 via-white to-amber-50/40 border-rose-200/90'
                : 'bg-gradient-to-r from-blue-50/70 via-white to-violet-50/50 border-blue-200/80'
          }`}
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                status === 'online'
                  ? 'bg-emerald-500 text-white'
                  : status === 'down'
                    ? 'bg-rose-500 text-white'
                    : 'bg-amber-500 text-white'
              }`}
            >
              {status === 'online' ? (
                <CheckIcon className="w-6 h-6" />
              ) : (
                <ShieldIcon className="w-6 h-6" />
              )}
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {status === 'online'
                  ? 'All Systems Operational'
                  : status === 'down'
                    ? 'Service Disruption Detected'
                    : 'Checking Package & Registry…'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {status === 'online'
                  ? `npm registry is responding normally for ${PACKAGE_META.npmName}@${liveVersion}.`
                  : status === 'down'
                    ? `Unable to verify ${PACKAGE_META.npmName} (${errorMsg ?? 'unknown error'}).`
                    : `Probing ${REGISTRY_ENDPOINT}…`}
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right shrink-0">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
              Last Auto-Check
            </span>
            <span className="text-sm font-mono font-semibold text-slate-900">
              {lastChecked ? lastChecked.toLocaleTimeString() : '—'}
            </span>
          </div>
        </div>

        {/* Key Telemetry Metrics */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Live Published Version', value: `v${liveVersion}` },
            { label: 'Current Latency', value: latencyMs !== null ? `${latencyMs} ms` : '—' },
            { label: 'Average Latency', value: avgLatency },
            { label: 'Session Uptime', value: sessionUptime },
          ].map((metric) => (
            <div key={metric.label} className="surface-card rounded-2xl p-5 bg-white/95">
              <p className="text-xs text-slate-500">{metric.label}</p>
              <p className="mt-1.5 text-2xl font-bold font-mono text-slate-900">{metric.value}</p>
            </div>
          ))}
        </div>

        {/* Monitored Component & Uptime Bars */}
        <div className="mt-6 surface-card rounded-3xl p-6 sm:p-8 bg-white/95">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                npm Registry Package Endpoint
              </h3>
              <code className="text-xs font-mono text-slate-500 break-all">
                {REGISTRY_ENDPOINT}
              </code>
            </div>
            <span
              className={`text-xs font-mono font-semibold px-3 py-1 rounded-full border ${
                status === 'online'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : status === 'down'
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
            >
              {httpCode ? `HTTP ${httpCode} OK` : errorMsg ?? 'Checking'}
            </span>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>Automatic Probe History (last {maxHistory} checks)</span>
              <span className="font-mono">{history.length} recorded</span>
            </div>
            <div
              className="grid gap-1.5"
              style={{ gridTemplateColumns: `repeat(${maxHistory}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: maxHistory }).map((_, idx) => {
                const offset = maxHistory - history.length
                const entry = idx >= offset ? history[idx - offset] : null
                return (
                  <span
                    key={idx}
                    title={
                      entry
                        ? `${entry.at.toLocaleTimeString()} — ${
                            entry.ok ? `Online (${entry.latency}ms)` : entry.error ?? 'Down'
                          }`
                        : 'Pending check'
                    }
                    className={`h-8 rounded-md transition-colors ${
                      entry
                        ? entry.ok
                          ? 'bg-emerald-500'
                          : 'bg-rose-500'
                        : 'bg-slate-200/70'
                    }`}
                  />
                )
              })}
            </div>
          </div>
        </div>

        {/* Recent Check Log */}
        <div className="mt-6 surface-card rounded-3xl p-6 sm:p-8 bg-white/95">
          <h3 className="text-base font-bold text-slate-900">Recent Automatic Checks</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200/80 text-slate-500">
                  <th className="py-2 pr-4 font-medium">Time</th>
                  <th className="py-2 pr-4 font-medium">Status</th>
                  <th className="py-2 pr-4 font-medium">HTTP</th>
                  <th className="py-2 font-medium">Latency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {[...history].reverse().slice(0, 8).map((entry, idx) => (
                  <tr key={idx}>
                    <td className="py-2.5 pr-4 text-slate-700">
                      {entry.at.toLocaleTimeString()}
                    </td>
                    <td className="py-2.5 pr-4">
                      <span
                        className={`inline-flex items-center gap-1.5 font-sans font-semibold ${
                          entry.ok ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            entry.ok ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                        />
                        {entry.ok ? 'Operational' : entry.error ?? 'Down'}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600">{entry.code ?? '—'}</td>
                    <td className="py-2.5 text-slate-600">
                      {entry.latency !== null ? `${entry.latency} ms` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
