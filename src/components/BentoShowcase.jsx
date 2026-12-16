import {
  ARCHITECTURE_MODULES,
  CORE_SUBMODULES,
  PACKAGE_META,
} from '../data/devkitData'
import { ArrowRightIcon, CheckIcon, LayersIcon, TerminalIcon } from './Icons'
import { useReveal } from '../hooks/useReveal'

export default function BentoShowcase({ onNavigate }) {
  const [ref, visible] = useReveal()

  const coreModule = ARCHITECTURE_MODULES.find((m) => m.id === 'core')
  const plannedModules = ARCHITECTURE_MODULES.filter((m) => m.status === 'planned')

  return (
    <section id="bento" className="py-16 sm:py-24 relative">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${visible ? 'is-visible' : ''}`}
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600">
              <LayersIcon className="w-3.5 h-3.5" />
              Toolkit Architecture
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Modular by design. Honest about scope.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            <strong className="font-semibold text-slate-900">{PACKAGE_META.name}</strong> ships{' '}
            <span className="font-semibold text-emerald-700">Core JavaScript Utilities</span> in{' '}
            <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
              v{PACKAGE_META.version}
            </code>
            , with 11 additional domain modules on the roadmap.
          </p>
        </div>

        {/* Top Bento Row: Implemented Core Module (7 cols) + Package Spec (5 cols) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Implemented Card (7 cols) */}
          <div className="lg:col-span-7 surface-card surface-card-hover rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-white via-[#F7FAFF] to-[#EFF5FF] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                  <CheckIcon className="w-3 h-3" />
                  Implemented • v{PACKAGE_META.version}
                </span>
                <code className="text-[11px] font-mono text-blue-700 bg-blue-50/90 border border-blue-200/70 px-2.5 py-1 rounded-full">
                  {coreModule?.importPath}
                </code>
              </div>

              <h3 className="mt-4 text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {coreModule?.name}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xl">
                {coreModule?.description}
              </p>

              {/* 7 Active Sub-module Pills */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CORE_SUBMODULES.map((sub) => (
                  <a
                    key={sub.id}
                    href={`/docs/core/${sub.id}`}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault()
                        onNavigate(`/docs/core/${sub.id}`)
                      }
                    }}
                    className="group rounded-2xl bg-white/95 border border-slate-200/80 hover:border-blue-300 px-3 py-2.5 shadow-2xs transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 group-hover:text-blue-700">
                        {sub.shortName}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </div>
                    <p className="mt-0.5 text-[11px] font-mono text-slate-500">
                      {sub.functions.length} functions
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                Exported from <code className="font-mono text-slate-700">@rexbiswas/devkit</code> &amp;{' '}
                <code className="font-mono text-slate-700">@rexbiswas/devkit/core</code>
              </span>
              <a
                href="/docs/core"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate('/docs/core')
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
              >
                <span>Explore Core Architecture</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Package Architecture Card (5 cols) */}
          <div className="lg:col-span-5 surface-card surface-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-white to-violet-50/45">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 border border-violet-200/70">
                  <TerminalIcon className="w-3 h-3" />
                  Package Spec
                </span>
                <span className="text-xs font-mono text-slate-400">npm registry</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900 tracking-tight">
                Verified Distribution
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Built for modern Node.js and bundler toolchains with dual module entry points and
                bundled declarations.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              {[
                { label: 'Package', value: PACKAGE_META.npmName },
                { label: 'Version', value: `v${PACKAGE_META.version}` },
                { label: 'Module Formats', value: 'ESM + CJS' },
                { label: 'Type Definitions', value: '.d.ts & .d.cts' },
                { label: 'Runtime Deps', value: '0 dependencies' },
                { label: 'Node Engine', value: PACKAGE_META.nodeEngine },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/90 border border-slate-200/75"
                >
                  <span className="text-xs text-slate-500">{row.label}</span>
                  <span className="text-xs font-mono font-semibold text-slate-900">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Planned Modules Roadmap Grid */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Planned Modules Roadmap ({plannedModules.length} Upcoming)
            </h3>
            <span className="text-xs text-slate-500">
              Not yet published in <code className="font-mono">v{PACKAGE_META.version}</code>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plannedModules.map((mod) => (
              <div
                key={mod.id}
                className="surface-card rounded-2xl p-5 bg-white/85 border border-slate-200/75 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-900">{mod.name}</h4>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/80">
                      Planned
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{mod.description}</p>
                </div>
                <p className="mt-3 text-[11px] font-mono text-slate-400">
                  Import path pending release
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
