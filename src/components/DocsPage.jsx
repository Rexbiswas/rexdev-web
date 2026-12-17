import { useEffect, useState } from 'react'
import { CHANGELOG_DATA, CORE_SUBMODULES, PACKAGE_META, VERSIONS_DATA } from '../data/devkitData'
import {
  CORE_CATEGORY_META,
  CORE_IMPLEMENTED_COUNT,
  CORE_PLANNED_TOTAL,
} from '../data/coreDocsData'
import { ALL_DOC_PAGES, DOC_GROUPS, DOC_PAGES_CONTENT } from '../data/docsContent'
import { ArrowRightIcon, CheckIcon, CloseIcon, CopyIcon, MenuIcon, SearchIcon } from './Icons'

export default function DocsPage({ activePath = '/docs/getting-started', onNavigate }) {
  const normalizedDocPath =
    activePath === '/docs' || activePath === '/docs/'
      ? '/docs/getting-started'
      : activePath === '/docs/api'
        ? '/docs/api-reference'
        : activePath

  const [expandedGroups, setExpandedGroups] = useState({ start: true, arch: true, ref: true })
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedKey, setCopiedKey] = useState(null)
  const [exampleLang, setExampleLang] = useState('ts')

  useEffect(() => {
    if (!mobileNavOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileNavOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileNavOpen])

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // ignore if clipboard blocked
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1600)
  }

  const toggleGroup = (id) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const goTo = (e, path, hash) => {
    if (onNavigate) {
      e.preventDefault()
      setMobileNavOpen(false)
      onNavigate(path, hash)
    }
  }

  const isApiReference = normalizedDocPath === '/docs/api-reference'
  const isCoreOverview = normalizedDocPath === '/docs/core'
  const isReleases = normalizedDocPath === '/docs/releases'
  const coreCategory = CORE_CATEGORY_META.find((c) => c.path === normalizedDocPath) ?? null
  const pageData = DOC_PAGES_CONTENT[normalizedDocPath] ?? DOC_PAGES_CONTENT['/docs/getting-started']

  const currentIdx = ALL_DOC_PAGES.findIndex((p) => p.path === normalizedDocPath)
  const prevPage = currentIdx > 0 ? ALL_DOC_PAGES[currentIdx - 1] : null
  const nextPage =
    currentIdx >= 0 && currentIdx < ALL_DOC_PAGES.length - 1 ? ALL_DOC_PAGES[currentIdx + 1] : null

  const tocItems = isApiReference
    ? CORE_SUBMODULES.map((sub) => ({ id: sub.id, label: sub.name }))
    : isReleases
      ? CHANGELOG_DATA.releases.map((r) => ({ id: `v-${r.version}`, label: `v${r.version}` }))
      : isCoreOverview
      ? [
          { id: 'core-tree', label: 'Core Architecture' },
          { id: 'core-principles', label: 'Imports & Tree-Shaking' },
          { id: 'core-categories', label: '7 Core Categories' },
        ]
      : coreCategory
        ? coreCategory.functions.map((fn) => ({ id: fn.name, label: `${fn.name}()` }))
        : pageData.sections.map((s) => ({ id: s.id, label: s.heading }))

  // Search across doc pages & verified core functions
  const q = searchQuery.trim().toLowerCase()
  const searchResults = q
    ? [
        ...ALL_DOC_PAGES.filter((p) => p.title.toLowerCase().includes(q)).map((p) => ({
          label: p.title,
          sublabel: 'Documentation Page',
          path: p.path,
        })),
        ...CORE_CATEGORY_META.flatMap((cat) =>
          cat.functions
            .filter(
              (fn) =>
                fn.name.toLowerCase().includes(q) || fn.description.toLowerCase().includes(q)
            )
            .map((fn) => ({
              label: `${fn.name}()`,
              sublabel: `${cat.title} • ${cat.importPath}`,
              path: cat.path,
              hash: fn.name,
            }))
        ),
      ].slice(0, 10)
    : []

  const renderSidebarContent = () => (
    <div className="space-y-4">
      <div className="relative">
        <SearchIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search docs & APIs..."
          aria-label="Search documentation and APIs"
          className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400"
        />
      </div>

      {q ? (
        <div className="space-y-1" role="region" aria-label="Search results">
          <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Results ({searchResults.length})
          </p>
          {searchResults.length === 0 ? (
            <p className="px-2 py-2 text-xs text-slate-500">No matches found.</p>
          ) : (
            searchResults.map((res, idx) => (
              <a
                key={`${res.path}-${res.label}-${idx}`}
                href={res.hash ? `${res.path}#${res.hash}` : res.path}
                onClick={(e) => {
                  setSearchQuery('')
                  goTo(e, res.path, res.hash)
                }}
                className="block px-2.5 py-2 rounded-xl hover:bg-blue-50/70 transition-colors"
              >
                <p className="text-xs font-semibold text-slate-900 font-mono">{res.label}</p>
                <p className="text-[11px] text-slate-500 truncate">{res.sublabel}</p>
              </a>
            ))
          )}
        </div>
      ) : (
        <nav aria-label="Documentation navigation" className="space-y-3">
          {DOC_GROUPS.map((group) => {
            const isOpen = !!expandedGroups[group.id]
            return (
              <div key={group.id}>
                <button
                  type="button"
                  onClick={() => toggleGroup(group.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <span>{group.label}</span>
                  <span className="font-mono text-xs">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <ul className="mt-1 space-y-0.5">
                    {group.items.map((item) => {
                      const active = normalizedDocPath === item.path
                      return (
                        <li key={item.path}>
                          <a
                            href={item.path}
                            onClick={(e) => goTo(e, item.path)}
                            aria-current={active ? 'page' : undefined}
                            className={`block px-3 py-2 rounded-xl text-xs transition-colors ${
                              active
                                ? 'bg-gradient-to-r from-blue-50 to-violet-50 text-blue-700 font-semibold border border-blue-200/60'
                                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                            }`}
                          >
                            {item.title}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </nav>
      )}
    </div>
  )

  const pageTitle = isApiReference
    ? 'API Reference'
    : isReleases
      ? 'Releases & Changelog'
      : isCoreOverview
        ? 'Core JavaScript Utilities'
        : coreCategory
          ? coreCategory.title
          : pageData.title

  const pageSubtitle = isApiReference
    ? `Verified TypeScript signatures and constants exported from ${PACKAGE_META.npmName}@${PACKAGE_META.version}.`
    : isReleases
      ? `Synchronized release history and changelog for ${PACKAGE_META.npmName} (latest: v${VERSIONS_DATA.latest}).`
      : isCoreOverview
      ? `${CORE_IMPLEMENTED_COUNT} implemented utilities across 7 categories (${CORE_PLANNED_TOTAL} planned Phase 2 scope).`
      : coreCategory
        ? `${coreCategory.description} (${coreCategory.implementedCount} implemented • ${coreCategory.testCount} unit tests).`
        : pageData.subtitle

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Mobile Docs Drawer & Search Bar */}
        <div className="lg:hidden mb-5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white border border-slate-200/90 text-xs font-semibold text-slate-800 shadow-2xs cursor-pointer"
          >
            <MenuIcon className="w-4 h-4" />
            <span>Docs Menu</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white border border-slate-200/90 text-xs font-medium text-slate-600 shadow-2xs cursor-pointer"
            aria-label="Open documentation search"
          >
            <SearchIcon className="w-3.5 h-3.5" />
            <span>Search</span>
          </button>
        </div>

        {/* Mobile Drawer Overlay */}
        {mobileNavOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs"
              onClick={() => setMobileNavOpen(false)}
              aria-hidden="true"
            />
            <div className="relative w-72 max-w-[85vw] bg-white h-full p-5 overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <span className="text-sm font-bold text-slate-900">Rex DevKit Docs</span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close documentation menu"
                  className="p-1.5 rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>
              {renderSidebarContent()}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="surface-card rounded-2xl p-4 bg-white/95 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto">
              {renderSidebarContent()}
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-7 min-w-0">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 mb-3">
              <a href="/" onClick={(e) => goTo(e, '/')} className="hover:text-slate-900">
                Home
              </a>
              <span>/</span>
              <a
                href="/docs/getting-started"
                onClick={(e) => goTo(e, '/docs/getting-started')}
                className="hover:text-slate-900"
              >
                Docs
              </a>
              {coreCategory && (
                <>
                  <span>/</span>
                  <a href="/docs/core" onClick={(e) => goTo(e, '/docs/core')} className="hover:text-slate-900">
                    Core
                  </a>
                </>
              )}
              <span>/</span>
              <span className="text-slate-900 font-medium truncate">{pageTitle}</span>
            </nav>

            <header className="pb-6 border-b border-slate-200/80 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">{pageTitle}</h1>
                <p className="mt-2 text-sm sm:text-base text-slate-600">{pageSubtitle}</p>
              </div>
              {coreCategory && (
                <div
                  className="inline-flex items-center p-0.5 rounded-full bg-slate-100 border border-slate-200/80"
                  role="group"
                  aria-label="Example language"
                >
                  {['ts', 'js'].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setExampleLang(lang)}
                      className={`px-3 py-1 rounded-full text-[11px] font-mono font-medium uppercase cursor-pointer ${
                        exampleLang === lang
                          ? 'bg-white text-slate-900 shadow-2xs'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </header>

            {/* /docs/releases Synchronized Release History */}
            {isReleases ? (
              <div className="mt-8 space-y-6">
                <section className="surface-card rounded-3xl p-6 bg-gradient-to-br from-white to-blue-50/40">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-blue-700 font-semibold">
                        Latest Release
                      </span>
                      <h2 className="text-2xl font-bold font-mono text-slate-900 mt-1">
                        {PACKAGE_META.npmName}@{VERSIONS_DATA.latest}
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={`${PACKAGE_META.githubUrl}/releases/tag/${VERSIONS_DATA.latestTag}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-full text-xs font-semibold bg-white border border-slate-200 hover:border-blue-300 text-slate-700"
                      >
                        GitHub Release
                      </a>
                      <a
                        href={PACKAGE_META.npmUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-full text-xs font-semibold bg-slate-900 text-white"
                      >
                        npm Package
                      </a>
                    </div>
                  </div>
                </section>

                {CHANGELOG_DATA.releases.map((rel) => (
                  <article
                    key={rel.version}
                    id={`v-${rel.version}`}
                    className="surface-card rounded-3xl p-6 bg-white/95 scroll-mt-24"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <h3 className="text-lg font-bold font-mono text-slate-900">v{rel.version}</h3>
                      <span className="text-xs font-mono text-slate-500">{rel.date ?? 'Released'}</span>
                    </div>
                    <div className="mt-4 space-y-4">
                      {Object.entries(rel.sections).map(([secName, items]) => (
                        <div key={secName}>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                            {secName}
                          </h4>
                          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
                            {items.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            ) : isCoreOverview ? (
              <div className="mt-8 space-y-8">
                <section id="core-tree" className="surface-card rounded-3xl p-6 bg-white/95 scroll-mt-24">
                  <h2 className="text-xl font-bold text-slate-900">Core Architecture Tree</h2>
                  <p className="mt-2 text-sm text-slate-600">
                    All 7 Core utility categories are compiled by <code className="font-mono text-xs">tsdown</code> into
                    both <code className="font-mono text-xs">@rexbiswas/devkit</code> and{' '}
                    <code className="font-mono text-xs">@rexbiswas/devkit/core</code>.
                  </p>
                  <pre className="mt-4 p-4 rounded-2xl bg-slate-900 text-sky-200 text-xs font-mono leading-relaxed overflow-x-auto">
                    <code>{`Rex DevKit (@rexbiswas/devkit)
  └── Core (@rexbiswas/devkit/core)
       ├── Array   (10 functions)
       ├── String  (10 functions)
       ├── Object  (10 functions)
       ├── Date    (9 functions)
       ├── Number  (10 functions)
       ├── Async   (8 functions + TimeoutError)
       └── ID      (4 functions)`}</code>
                  </pre>
                </section>

                <section id="core-principles" className="surface-card rounded-3xl p-6 bg-white/95 scroll-mt-24">
                  <h2 className="text-xl font-bold text-slate-900">
                    Modular Imports, Type Safety &amp; Tree-Shaking
                  </h2>
                  <div className="mt-3 space-y-2.5 text-sm text-slate-600 leading-relaxed">
                    <p>
                      <strong>Zero Runtime Dependencies:</strong> Every Core helper uses native
                      ECMAScript, Intl, and Web Crypto APIs with no third-party runtime packages.
                    </p>
                    <p>
                      <strong>Strict Type Safety:</strong> Compiled with TypeScript{' '}
                      <code className="font-mono text-xs">strict</code>,{' '}
                      <code className="font-mono text-xs">noUncheckedIndexedAccess</code>, and{' '}
                      <code className="font-mono text-xs">verbatimModuleSyntax</code>, shipping{' '}
                      <code className="font-mono text-xs">.d.ts</code> and{' '}
                      <code className="font-mono text-xs">.d.cts</code> declarations.
                    </p>
                    <p>
                      <strong>Tree-Shaking:</strong> <code className="font-mono text-xs">package.json</code> sets{' '}
                      <code className="font-mono text-xs">&quot;sideEffects&quot;: false</code> and{' '}
                      <code className="font-mono text-xs">tsdown.config.ts</code> enables{' '}
                      <code className="font-mono text-xs">treeshake: true</code>, so bundlers retain only imported functions.
                    </p>
                  </div>
                </section>

                <section id="core-categories" className="space-y-4 scroll-mt-24">
                  <h2 className="text-xl font-bold text-slate-900">Browse by Category</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CORE_CATEGORY_META.map((cat) => (
                      <a
                        key={cat.id}
                        href={cat.path}
                        onClick={(e) => goTo(e, cat.path)}
                        className="surface-card surface-card-hover rounded-2xl p-5 bg-white/95 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-base font-bold text-slate-900">{cat.title}</h3>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                              {cat.implementedCount} APIs
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-slate-600">{cat.description}</p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                          Open {cat.name} Docs <ArrowRightIcon className="w-3 h-3" />
                        </span>
                      </a>
                    ))}
                  </div>
                </section>
              </div>
            ) : coreCategory ? (
              /* Dedicated /docs/core/<category> Page with all 11 required fields per function */
              <div className="mt-8 space-y-6">
                {coreCategory.functions.map((fn) => {
                  const codeText = exampleLang === 'ts' ? fn.exampleTs : fn.exampleJs
                  return (
                    <article
                      key={fn.name}
                      id={fn.name}
                      className="surface-card rounded-3xl p-6 bg-white/95 scroll-mt-24"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-xl font-bold font-mono text-slate-900">{fn.name}()</h2>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                          Implemented • Returns {fn.returnType}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-slate-600">{fn.description}</p>

                      {/* Import & Syntax */}
                      <div className="mt-4 grid grid-cols-1 gap-2">
                        <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-blue-50/70 border border-blue-200/60">
                          <code className="text-xs font-mono text-blue-800 truncate">{fn.importStmt}</code>
                          <button
                            type="button"
                            onClick={() => copyText(`imp-${fn.name}`, fn.importStmt)}
                            className="text-xs font-medium text-blue-700 hover:text-blue-900 shrink-0 cursor-pointer"
                            aria-label={`Copy import for ${fn.name}`}
                          >
                            {copiedKey === `imp-${fn.name}` ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                        <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-mono text-slate-800">
                          <span className="text-slate-400 mr-2">Syntax:</span>
                          {fn.syntax}
                        </div>
                      </div>

                      {/* Parameters */}
                      <div className="mt-4">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Parameters &amp; Return Type
                        </h3>
                        {fn.parameters.length === 0 ? (
                          <p className="mt-1.5 text-xs text-slate-500 font-mono">None → {fn.returnType}</p>
                        ) : (
                          <div className="mt-2 space-y-1.5">
                            {fn.parameters.map((p) => (
                              <div
                                key={p.name}
                                className="flex flex-wrap items-baseline gap-2 text-xs px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/70"
                              >
                                <code className="font-mono font-semibold text-slate-900">{p.name}</code>
                                <code className="font-mono text-blue-700">{p.type}</code>
                                <span className="text-slate-500">— {p.note}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Practical Example + Expected Output */}
                      <div className="mt-4 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                          <span>Example ({exampleLang.toUpperCase()})</span>
                          <button
                            type="button"
                            onClick={() => copyText(`ex-${fn.name}`, codeText)}
                            className="inline-flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
                          >
                            {copiedKey === `ex-${fn.name}` ? (
                              <>
                                <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <CopyIcon className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 text-xs font-mono text-slate-100 leading-relaxed overflow-x-auto">
                          <code>{codeText}</code>
                        </pre>
                        <div className="px-4 py-2.5 bg-slate-950/70 border-t border-slate-800 text-[11px] font-mono text-sky-300 whitespace-pre-wrap">
                          <span className="text-slate-400 mr-2">Output:</span>
                          {fn.expectedOutput}
                        </div>
                      </div>

                      {/* Edge Cases, Errors & Related */}
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                          <span className="font-semibold text-slate-800 block mb-0.5">Edge Cases</span>
                          <span className="text-slate-600">{fn.edgeCases}</span>
                        </div>
                        <div className="p-3 rounded-xl bg-rose-50/50 border border-rose-200/60">
                          <span className="font-semibold text-rose-900 block mb-0.5">Error Behavior</span>
                          <span className="text-rose-800">{fn.errorBehavior}</span>
                        </div>
                      </div>

                      {fn.related.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="text-slate-400">Related:</span>
                          {fn.related.map((rel) => (
                            <a
                              key={rel}
                              href={`#${rel}`}
                              className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                            >
                              {rel}()
                            </a>
                          ))}
                        </div>
                      )}
                    </article>
                  )
                })}
              </div>
            ) : isApiReference ? (
              <div className="mt-8 space-y-8">
                <section className="surface-card rounded-3xl p-6 bg-white/95">
                  <h2 className="text-lg font-bold text-slate-900">Package Constants &amp; Error Class</h2>
                  <div className="mt-4 space-y-2.5 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/75">
                      <span className="text-blue-700">PACKAGE_NAME</span>: &quot;@rexbiswas/devkit&quot;
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/75">
                      <span className="text-blue-700">PACKAGE_VERSION</span>: &quot;{PACKAGE_META.version}&quot;
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/75">
                      <span className="text-blue-700">CORE_MODULE_NAME</span>: &quot;@rexbiswas/devkit/core&quot;
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/75">
                      <span className="text-blue-700">class TimeoutError extends Error</span>
                    </div>
                  </div>
                </section>

                {CORE_SUBMODULES.map((sub) => (
                  <section key={sub.id} id={sub.id} className="surface-card rounded-3xl p-6 bg-white/95 scroll-mt-24">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-xl font-bold text-slate-900">{sub.name}</h2>
                      <a
                        href={`/docs/core/${sub.id}`}
                        onClick={(e) => goTo(e, `/docs/core/${sub.id}`)}
                        className="text-xs font-semibold text-blue-700 hover:text-blue-800"
                      >
                        Full {sub.shortName} Docs →
                      </a>
                    </div>
                    <div className="mt-4 space-y-3">
                      {sub.functions.map((fn) => (
                        <div key={fn.name} className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                          <h3 className="text-sm font-bold font-mono text-slate-900">{fn.name}</h3>
                          <pre className="mt-2 text-[11.5px] font-mono text-blue-800 bg-white px-3 py-2 rounded-xl border border-slate-200/70 overflow-x-auto">
                            <code>{fn.signature}</code>
                          </pre>
                          <p className="mt-2 text-xs text-slate-600">{fn.summary}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="mt-8 space-y-8">
                {pageData.sections.map((section) => (
                  <section key={section.id} id={section.id} className="surface-card rounded-3xl p-6 bg-white/95 scroll-mt-24">
                    <h2 className="text-xl font-bold text-slate-900">{section.heading}</h2>
                    <div className="mt-3 space-y-2.5 text-sm text-slate-600 leading-relaxed">
                      {section.body.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                    {section.code && (
                      <div className="mt-4 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                          <span>{section.code.label}</span>
                          <button
                            type="button"
                            onClick={() => copyText(section.id, section.code.content)}
                            className="inline-flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
                          >
                            {copiedKey === section.id ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                        <pre className="p-4 text-xs font-mono text-slate-100 leading-relaxed overflow-x-auto">
                          <code>{section.code.content}</code>
                        </pre>
                      </div>
                    )}
                  </section>
                ))}
              </div>
            )}

            {/* Previous / Next Page Navigation */}
            <nav aria-label="Pagination" className="mt-10 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevPage ? (
                <a
                  href={prevPage.path}
                  onClick={(e) => goTo(e, prevPage.path)}
                  className="surface-card rounded-2xl p-4 bg-white/95 hover:border-blue-300 transition-colors"
                >
                  <span className="text-[11px] font-mono uppercase text-slate-400">← Previous</span>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{prevPage.title}</p>
                </a>
              ) : (
                <div />
              )}

              {nextPage && (
                <a
                  href={nextPage.path}
                  onClick={(e) => goTo(e, nextPage.path)}
                  className="surface-card rounded-2xl p-4 bg-white/95 hover:border-blue-300 transition-colors text-right"
                >
                  <span className="text-[11px] font-mono uppercase text-slate-400 inline-flex items-center gap-1 justify-end">
                    Next <ArrowRightIcon className="w-3 h-3" />
                  </span>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{nextPage.title}</p>
                </a>
              )}
            </nav>
          </div>

          {/* Right Table of Contents */}
          <aside className="hidden lg:block lg:col-span-2">
            <div className="sticky top-24 pl-2 max-h-[calc(100vh-7rem)] overflow-y-auto">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                On this page
              </p>
              <ul className="space-y-1.5 border-l border-slate-200/80 pl-3">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block text-xs text-slate-500 hover:text-blue-700 transition-colors truncate"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
