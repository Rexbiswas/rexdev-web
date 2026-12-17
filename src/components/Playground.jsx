import { useState } from 'react'
import * as devkit from '@rexbiswas/devkit'
import * as devkitCore from '@rexbiswas/devkit/core'
import { CORE_CATEGORY_META } from '../data/coreDocsData'
import { PACKAGE_META } from '../data/devkitData'
import {
  ArrowRightIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  PlayIcon,
  RefreshIcon,
  SearchIcon,
} from './Icons'
import { useReveal } from '../hooks/useReveal'

/**
 * Safe live runners executing against the actual installed @rexbiswas/devkit@0.2.1 package.
 */
async function runVerifiedDemo(fnName) {
  switch (fnName) {
    // Array
    case 'unique':
      return devkit.unique([1, 2, 2, 3, 1])
    case 'chunk':
      return devkit.chunk([1, 2, 3, 4, 5], 2)
    case 'groupBy':
      return devkit.groupBy(['ant', 'bat', 'bear'], (s) => s[0] ?? '')
    case 'flatten':
      return devkit.flatten([1, [2, [3, 4]]], Infinity)
    case 'shuffle':
      return devkit.shuffle([1, 2, 3, 4, 5])
    case 'difference':
      return devkit.difference([1, 2, 3, 4], [2, 4])
    case 'intersection':
      return devkit.intersection([1, 2, 3], [2, 3, 4])
    case 'compact':
      return devkit.compact([0, 'a', false, '', 'b', null, undefined])
    case 'partition':
      return devkit.partition([1, 2, 3, 4], (n) => n % 2 === 0)
    case 'sortBy':
      return devkit.sortBy([{ n: 3 }, { n: 1 }, { n: 2 }], 'n', 'asc')

    // String
    case 'capitalize':
      return devkit.capitalize('hELLO')
    case 'camelCase':
      return devkit.camelCase('hello-world_test')
    case 'kebabCase':
      return devkit.kebabCase('helloWorld')
    case 'snakeCase':
      return devkit.snakeCase('helloWorld')
    case 'slugify':
      return devkit.slugify('Crème Brûlée & Café')
    case 'truncate':
      return devkit.truncate('Hello World', 8)
    case 'reverse':
      return devkit.reverse('🚀abc')
    case 'wordCount':
      return devkit.wordCount('hello world from rex devkit')
    case 'escapeHTML':
      return devkit.escapeHTML('<b>Hi</b>')
    case 'removeWhitespace':
      return devkit.removeWhitespace(' a \n b ')

    // Object
    case 'deepClone':
      return devkit.deepClone({ user: { name: 'Rex' } })
    case 'deepMerge':
      return devkit.deepMerge({ a: { x: 1 } }, { a: { y: 2 } })
    case 'pick':
      return devkit.pick({ id: 1, name: 'Rex', secret: 'x' }, ['id', 'name'])
    case 'omit':
      return devkit.omit({ id: 1, secret: 'x' }, ['secret'])
    case 'get':
      return devkit.get({ user: { name: 'Rex' } }, 'user.name', 'Anon')
    case 'set':
      return devkit.set({ user: { name: 'Rex' } }, 'user.role', 'admin')
    case 'has':
      return devkit.has({ a: { b: 1 } }, 'a.b')
    case 'isEmpty':
      return devkit.isEmpty({})
    case 'deepEqual':
      return devkit.deepEqual({ a: [1, 2] }, { a: [1, 2] })
    case 'flattenObject':
      return devkit.flattenObject({ a: { b: 1 } })

    // Date
    case 'formatDate':
      return devkit.formatDate('2026-07-15T12:00:00Z', { timeZone: 'UTC', dateStyle: 'medium' })
    case 'timeAgo':
      return devkit.timeAgo(Date.now() - 300_000)
    case 'dateDifference':
      return devkit.dateDifference('2026-01-01', '2026-01-04', 'days')
    case 'addDays':
      return devkit.addDays('2024-02-28T00:00:00Z', 1, true).toISOString()
    case 'subtractDays':
      return devkit.subtractDays('2024-03-01T00:00:00Z', 1, true).toISOString()
    case 'isToday':
      return devkit.isToday(new Date())
    case 'isWeekend':
      return devkit.isWeekend('2026-12-19T12:00:00Z', true)
    case 'startOfDay':
      return devkit.startOfDay('2026-12-16T15:30:00Z', true).toISOString()
    case 'endOfDay':
      return devkit.endOfDay('2026-12-16T15:30:00Z', true).toISOString()

    // Number
    case 'clamp':
      return devkit.clamp(15, 0, 10)
    case 'round':
      return devkit.round(1.005, 2)
    case 'randomNumber':
      return devkit.randomNumber(1, 6, true)
    case 'percentage':
      return devkit.percentage(1, 3, 2)
    case 'sum':
      return devkit.sum([1, 2, 3])
    case 'average':
      return devkit.average([2, 4, 6])
    case 'min':
      return devkit.min([3, 1, 5])
    case 'max':
      return devkit.max([3, 1, 5])
    case 'formatNumber':
      return devkit.formatNumber(1234567.89)
    case 'formatCurrency':
      return devkit.formatCurrency(99.5, 'USD')

    // Async
    case 'sleep':
      await devkitCore.sleep(50)
      return 'Resolved after 50ms'
    case 'debounce': {
      const fn = devkitCore.debounce((v) => v, 200)
      fn.cancel()
      return 'DebouncedFunction created & cancelled'
    }
    case 'throttle': {
      const fn = devkitCore.throttle(() => Date.now(), 100)
      fn.cancel()
      return 'ThrottledFunction created & cancelled'
    }
    case 'retry':
      return devkitCore.retry((attempt) => (attempt < 2 ? Promise.reject(new Error('tmp')) : 'ok'), {
        retries: 3,
        delayMs: 10,
      })
    case 'timeout':
      try {
        await devkitCore.timeout(20, 'Demo timeout')
      } catch (err) {
        return `${err.name}: ${err.message}`
      }
      return null
    case 'withTimeout':
      return devkitCore.withTimeout(Promise.resolve('done'), 1000)
    case 'promiseAllSettled':
      return devkitCore.promiseAllSettled([Promise.resolve(1), Promise.resolve('a')])
    case 'createQueue': {
      const q = devkitCore.createQueue({ concurrency: 2 })
      return q.add(() => 'task-1')
    }

    // ID
    case 'generateId':
      return devkit.generateId(16)
    case 'generateUUID':
      return devkit.generateUUID()
    case 'generateNanoId':
      return devkit.generateNanoId()
    case 'generateShortId':
      return devkit.generateShortId(8)

    default:
      return null
  }
}

function highlightLine(line) {
  if (line.trim().startsWith('//') || line.trim().startsWith('/*') || line.trim().startsWith('*')) {
    return <span className="text-slate-400 italic">{line}</span>
  }
  const tokens = line.split(
    /(\b(?:import|from|export|function|async|await|return|const|let|interface|as|new)\b|'[^']*'|`[^`]*`)/g
  )
  return tokens.map((part, idx) => {
    if (!part) return null
    if (/^(import|from|export|function|async|await|return|const|let|interface|as|new)$/.test(part)) {
      return (
        <span key={idx} className="text-violet-600 font-medium">
          {part}
        </span>
      )
    }
    if (/^('[^']*'|`[^`]*`)$/.test(part)) {
      return (
        <span key={idx} className="text-emerald-600">
          {part}
        </span>
      )
    }
    return (
      <span key={idx} className="text-slate-800">
        {part}
      </span>
    )
  })
}

export default function Playground({ onNavigate }) {
  const [ref, visible] = useReveal(0.1)
  const [activeCatId, setActiveCatId] = useState(CORE_CATEGORY_META[0].id)
  const [selectedFnName, setSelectedFnName] = useState(CORE_CATEGORY_META[0].functions[0].name)
  const [search, setSearch] = useState('')
  const [language, setLanguage] = useState('ts')
  const [copiedType, setCopiedType] = useState(null)
  const [liveResult, setLiveResult] = useState(null)
  const [isRunning, setIsRunning] = useState(false)

  const currentCategory =
    CORE_CATEGORY_META.find((c) => c.id === activeCatId) ?? CORE_CATEGORY_META[0]

  const filteredFunctions = currentCategory.functions.filter((fn) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return fn.name.toLowerCase().includes(q) || fn.description.toLowerCase().includes(q)
  })

  const activeFn =
    currentCategory.functions.find((fn) => fn.name === selectedFnName) ??
    filteredFunctions[0] ??
    currentCategory.functions[0]

  const code = language === 'ts' ? activeFn.exampleTs : activeFn.exampleJs

  const handleCategoryChange = (cat) => {
    setActiveCatId(cat.id)
    setSelectedFnName(cat.functions[0].name)
    setSearch('')
    setLiveResult(null)
  }

  const handleSelectFn = (fnName) => {
    setSelectedFnName(fnName)
    setLiveResult(null)
  }

  const handleCopy = async (type, text) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // ignore if clipboard blocked
    }
    setCopiedType(type)
    setTimeout(() => setCopiedType(null), 1600)
  }

  const handleRunLive = async () => {
    setIsRunning(true)
    try {
      const output = await runVerifiedDemo(activeFn.name)
      setLiveResult(
        typeof output === 'string' ? output : JSON.stringify(output, null, 2)
      )
    } catch (err) {
      setLiveResult(`Error: ${err?.message ?? String(err)}`)
    } finally {
      setIsRunning(false)
    }
  }

  const handleReset = () => {
    setLiveResult(null)
    setSearch('')
    setLanguage('ts')
  }

  return (
    <section id="playground" className="py-16 sm:py-24 relative">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${visible ? 'is-visible' : ''}`}
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-600">
              <CodeIcon className="w-3.5 h-3.5" />
              Interactive Core Playground
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Test verified {PACKAGE_META.npmName} APIs live
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Executes directly against{' '}
            <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
              {PACKAGE_META.npmName}@{PACKAGE_META.version}
            </code>{' '}
            in your browser for browser-compatible APIs.
          </p>
        </div>

        {/* Playground Shell */}
        <div className="mt-10 surface-card rounded-3xl overflow-hidden bg-white/95 border border-slate-200/80 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.14)]">
          {/* 7 Category Tabs + Search + Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-slate-200/75 bg-gradient-to-r from-[#F9FBFF] via-white to-[#F7F5FF]">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Core utility categories"
            >
              {CORE_CATEGORY_META.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCatId === cat.id}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    activeCatId === cat.id
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <SearchIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={`Filter ${currentCategory.name}...`}
                  aria-label={`Filter ${currentCategory.name} functions`}
                  className="w-full sm:w-44 min-h-[40px] sm:min-h-0 pl-8 pr-2.5 py-1.5 rounded-full bg-white border border-slate-200/80 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-400"
                />
              </div>

              <div
                className="inline-flex items-center p-0.5 rounded-full bg-slate-100 border border-slate-200/80"
                role="group"
                aria-label="Language selection"
              >
                {['ts', 'js'].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-medium uppercase cursor-pointer ${
                      language === lang
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200/80 hover:border-slate-300 cursor-pointer"
                aria-label="Reset playground example"
              >
                <RefreshIcon className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Function List Column */}
            <div className="min-w-0 lg:col-span-3 p-3 border-b lg:border-b-0 lg:border-r border-slate-200/75 bg-slate-50/60 max-h-56 lg:max-h-[430px] overflow-y-auto">
              <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {currentCategory.name} ({filteredFunctions.length})
              </p>
              <div className="mt-1 space-y-1">
                {filteredFunctions.map((fn) => (
                  <button
                    key={fn.name}
                    type="button"
                    onClick={() => handleSelectFn(fn.name)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
                      activeFn.name === fn.name
                        ? 'bg-white text-blue-700 font-semibold border border-blue-200/80 shadow-2xs'
                        : 'text-slate-700 hover:bg-white/70'
                    }`}
                  >
                    {fn.name}()
                  </button>
                ))}
              </div>
            </div>

            {/* Code & Details Column */}
            <div className="min-w-0 lg:col-span-5 p-4 sm:p-6 bg-[#FCFDFF] border-b lg:border-b-0 lg:border-r border-slate-200/75 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <code className="text-[11px] font-mono text-blue-700 bg-blue-50 border border-blue-200/70 px-2.5 py-0.5 rounded-full truncate">
                    {activeFn.importStmt}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy('import', activeFn.importStmt)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 shrink-0 cursor-pointer"
                  >
                    {copiedType === 'import' ? (
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <CopyIcon className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedType === 'import' ? 'Copied' : 'Import'}</span>
                  </button>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 overflow-x-auto">
                  <pre className="text-[12.5px] leading-6 font-mono">
                    <code>
                      {code.split('\n').map((line, i) => (
                        <div key={i} className="table-row">
                          <span className="table-cell pr-3 text-right select-none text-slate-300 text-[11px] w-6">
                            {i + 1}
                          </span>
                          <span className="table-cell">{highlightLine(line)}</span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                {activeFn.browserCompatible === false ? (
                  <span className="inline-flex items-center justify-center min-h-[44px] sm:min-h-0 px-4 py-2 rounded-full text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200">
                    Node.js {PACKAGE_META.nodeEngine} only (browser run disabled)
                  </span>
                ) : activeFn.hasExample === false ? (
                  <span className="inline-flex items-center justify-center min-h-[44px] sm:min-h-0 px-4 py-2 rounded-full text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200">
                    Example pending for new export
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleRunLive}
                    disabled={isRunning}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-sm disabled:opacity-60 cursor-pointer"
                  >
                    <PlayIcon className="w-3.5 h-3.5" />
                    <span>{isRunning ? 'Running…' : 'Run Live'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleCopy('code', code)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 bg-white border border-slate-200/80 hover:border-blue-300 cursor-pointer"
                >
                  {copiedType === 'code' ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied Example</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>Copy Example</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Function Details & Live Execution Output */}
            <div className="min-w-0 lg:col-span-4 p-5 sm:p-6 bg-gradient-to-br from-[#F8FAFF] to-[#F6F4FF] flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold font-mono text-slate-900">
                    {activeFn.name}()
                  </h3>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                    Returns {activeFn.returnType}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {activeFn.description}
                </p>

                <div className="mt-4 rounded-2xl bg-slate-900 text-slate-100 p-4 border border-slate-800">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                    {liveResult !== null ? 'Live Package Output' : 'Expected Output'}
                  </p>
                  <pre className="text-[11.5px] font-mono leading-relaxed text-sky-200 whitespace-pre-wrap break-words">
                    {liveResult !== null ? liveResult : activeFn.expectedOutput}
                  </pre>
                </div>

                <div className="mt-3 p-3 rounded-xl bg-white/90 border border-slate-200/75 text-[11px] text-slate-600">
                  <strong className="text-slate-800">Edge cases:</strong> {activeFn.edgeCases}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-mono">
                  {currentCategory.testCount} unit tests passing
                </span>
                <a
                  href={`${currentCategory.path}#${activeFn.name}`}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate(currentCategory.path, activeFn.name)
                    }
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                >
                  <span>Full Docs</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
