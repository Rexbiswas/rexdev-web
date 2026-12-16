import { useState } from 'react'
import { PACKAGE_META } from '../data/devkitData'
import { ArrowRightIcon, CheckIcon, CopyIcon, GitHubIcon } from './Icons'
import { useReveal } from '../hooks/useReveal'

const PACKAGE_FACTS = [
  {
    value: `v${PACKAGE_META.version}`,
    label: 'Published npm Version',
    accent: 'from-blue-600 to-sky-500',
  },
  {
    value: '7',
    label: 'Implemented Core Suites',
    accent: 'from-indigo-600 to-blue-500',
  },
  {
    value: '0',
    label: 'Runtime Dependencies',
    accent: 'from-violet-600 to-indigo-500',
  },
  {
    value: PACKAGE_META.license,
    label: `License • Node ${PACKAGE_META.nodeEngine}`,
    accent: 'from-emerald-600 to-teal-500',
  },
]

export default function StatsAndCTA({ onNavigate }) {
  const [ref, visible] = useReveal(0.15)
  const [copied, setCopied] = useState(false)

  const installCmd = `npm i ${PACKAGE_META.npmName}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCmd)
    } catch {
      // ignore if clipboard blocked
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="install" className="py-16 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${visible ? 'is-visible' : ''}`}
      >
        {/* Factual Package Metadata Strip */}
        <div className="surface-card rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-white via-[#F9FBFF] to-[#F5F3FF]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {PACKAGE_FACTS.map((fact) => (
              <div key={fact.label} className="space-y-1.5">
                <p
                  className={`text-3xl sm:text-4xl font-bold font-mono tracking-tight bg-gradient-to-r ${fact.accent} bg-clip-text text-transparent`}
                >
                  {fact.value}
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-600">{fact.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA Card */}
        <div className="mt-8 relative overflow-hidden surface-card rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-white via-[#F3F8FF] to-[#F3EFFF]">
          <div
            className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 rounded-full bg-blue-200/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -left-12 -bottom-16 w-64 h-64 rounded-full bg-violet-200/35 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-700 bg-white/80 border border-blue-200/70 px-3 py-1 rounded-full">
                {PACKAGE_META.license} Licensed • v{PACKAGE_META.version}
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Start building with{' '}
                <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                  {PACKAGE_META.name}
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Install <code className="font-mono text-xs bg-white/80 px-1.5 py-0.5 rounded">{PACKAGE_META.npmName}</code>,
                import verified core utilities, and explore the API reference.
              </p>
            </div>

            <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm">
                <code className="text-xs sm:text-sm font-mono text-slate-800">{installCmd}</code>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                  aria-label="Copy npm install command"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700" role="status" aria-live="polite">
                        Copied
                      </span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href="/docs"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate('/docs')
                  }
                }}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-slate-900 via-blue-900 to-violet-900 hover:from-blue-600 hover:to-violet-600 shadow-[0_10px_28px_-6px_rgba(37,99,235,0.42)] transition-all duration-300"
              >
                <span>Read Docs</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              <a
                href={PACKAGE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-semibold text-slate-700 hover:text-slate-900 bg-white/90 border border-slate-200/90 hover:border-blue-300 transition-colors"
                aria-label="View Rex DevKit on GitHub"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
