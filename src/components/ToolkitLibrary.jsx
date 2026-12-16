import { useState } from 'react'
import { ARCHITECTURE_MODULES, CORE_SUBMODULES } from '../data/devkitData'
import { ArrowRightIcon, BoxIcon, CheckIcon, CopyIcon, SearchIcon } from './Icons'
import { useReveal } from '../hooks/useReveal'

const STATUS_FILTERS = ['All', 'Implemented', 'Planned']

export default function ToolkitLibrary({ onNavigate }) {
  const [ref, visible] = useReveal()
  const [statusFilter, setStatusFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [copiedId, setCopiedId] = useState(null)

  const handleCopyImport = async (id, importPath) => {
    try {
      await navigator.clipboard.writeText(`import { /* ... */ } from '${importPath}'`)
    } catch {
      // ignore if clipboard blocked
    }
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  // Combine verified Core sub-modules + planned domain modules into searchable catalog
  const plannedEntries = ARCHITECTURE_MODULES.filter((m) => m.status === 'planned').map((m) => ({
    id: m.id,
    name: `${m.name} Module`,
    status: 'planned',
    description: m.description,
    importPath: null,
    exampleCode: null,
    functions: [],
    docsHref: '/docs#roadmap',
  }))

  const implementedEntries = CORE_SUBMODULES.map((sub) => ({
    id: sub.id,
    name: sub.name,
    status: 'implemented',
    description: sub.description,
    importPath: sub.importPath,
    subpathImport: sub.subpathImport,
    exampleCode: sub.exampleCode,
    functions: sub.functions,
    docsHref: `/docs/core/${sub.id}`,
  }))

  const allEntries = [...implementedEntries, ...plannedEntries]

  const filtered = allEntries.filter((item) => {
    const matchesStatus =
      statusFilter === 'All' || item.status === statusFilter.toLowerCase()
    const q = search.trim().toLowerCase()
    if (!q) return matchesStatus
    const matchesText =
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      (item.importPath && item.importPath.toLowerCase().includes(q)) ||
      item.functions.some((fn) => fn.name.toLowerCase().includes(q))
    return matchesStatus && matchesText
  })

  return (
    <section id="library" className="py-16 sm:py-24 relative">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${visible ? 'is-visible' : ''}`}
      >
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600">
              <BoxIcon className="w-3.5 h-3.5" />
              Toolkit Library
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Search implemented &amp; planned modules
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Filter by status or search by module or utility name (e.g.{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">retry</code>,{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">slugify</code>,{' '}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">Security</code>).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <SearchIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search modules or functions..."
                aria-label="Search toolkit modules and functions"
                className="w-full sm:w-64 min-h-[44px] sm:min-h-0 pl-9 pr-3.5 py-2 rounded-full bg-white/95 border border-slate-200/90 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400 shadow-2xs"
              />
            </div>

            {/* Status Filter Pills */}
            <div
              className="w-full sm:w-auto inline-flex p-1 rounded-full bg-slate-100/80 border border-slate-200/70"
              role="tablist"
              aria-label="Filter modules by implementation status"
            >
              {STATUS_FILTERS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === tab}
                  onClick={() => setStatusFilter(tab)}
                  className={`flex-1 sm:flex-initial min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    statusFilter === tab
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Module Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 surface-card rounded-3xl p-10 text-center">
            <p className="text-sm font-medium text-slate-700">
              No modules matched &ldquo;{search}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setStatusFilter('All')
              }}
              className="mt-3 px-4 py-1.5 rounded-full text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filtered.map((item) => {
              const isImplemented = item.status === 'implemented'
              return (
                <article
                  key={item.id}
                  className="min-w-0 overflow-hidden surface-card surface-card-hover rounded-3xl p-5 sm:p-6 flex flex-col justify-between bg-white/95"
                >
                  <div className="min-w-0">
                    {/* Header: Title + Status Badge */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shrink-0 ${
                          isImplemented
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                            : 'bg-slate-100 text-slate-600 border-slate-200/80'
                        }`}
                      >
                        {isImplemented ? 'Implemented' : 'Planned'}
                      </span>
                    </div>

                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Verified Import Path & Example Code ONLY for Implemented Modules */}
                    {isImplemented && item.importPath && (
                      <>
                        <div className="mt-4 flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-blue-50/70 border border-blue-200/60">
                          <code className="text-[11px] font-mono text-blue-800 truncate">
                            {item.importPath}
                          </code>
                          <button
                            type="button"
                            onClick={() => handleCopyImport(item.id, item.importPath)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:text-blue-900 shrink-0 cursor-pointer"
                            aria-label={`Copy import path for ${item.name}`}
                          >
                            {copiedId === item.id ? (
                              <>
                                <CheckIcon className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-700">Copied</span>
                              </>
                            ) : (
                              <CopyIcon className="w-3 h-3" />
                            )}
                          </button>
                        </div>

                        {item.exampleCode && (
                          <pre className="mt-3 p-3 rounded-xl bg-slate-900 text-slate-100 text-[11px] font-mono leading-relaxed overflow-x-auto">
                            <code>{item.exampleCode}</code>
                          </pre>
                        )}
                      </>
                    )}
                  </div>

                  {/* Card Footer: Function Count / Roadmap Note + Docs Link */}
                  <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-500">
                      {isImplemented
                        ? `${item.functions.length} verified functions`
                        : 'Scheduled for future release'}
                    </span>
                    <a
                      href={item.docsHref}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault()
                          const [path, hash] = item.docsHref.split('#')
                          onNavigate(path, hash)
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                    >
                      <span>{isImplemented ? 'API Docs' : 'Roadmap'}</span>
                      <ArrowRightIcon className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
