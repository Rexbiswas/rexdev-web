import { useState } from 'react'
import { PACKAGE_MANAGERS, PACKAGE_META } from '../data/devkitData'
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  LayersIcon,
  ShieldIcon,
} from './Icons'
import PackageStatusBadge from './PackageStatusBadge'

export default function Hero({ onNavigate }) {
  const [pkgManager, setPkgManager] = useState('npm')
  const [copied, setCopied] = useState(false)
  const [moduleFormat, setModuleFormat] = useState('ESM')

  const currentCmd = PACKAGE_MANAGERS.find((p) => p.id === pkgManager)?.cmd ?? ''

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCmd)
    } catch {
      // ignore if clipboard blocked
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section
      id="overview"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32"
    >
      {/* Layer 1: Soft Ice Blue & Lavender Animated Ambient Gradient Orbs (reduced on small mobile) */}
      <div
        className="hidden sm:block pointer-events-none absolute -top-28 left-1/4 w-[540px] h-[540px] rounded-full opacity-70 blur-3xl animate-orb"
        style={{
          background:
            'radial-gradient(circle, rgba(191, 219, 254, 0.55) 0%, rgba(224, 242, 254, 0.25) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-10 right-[8%] w-[460px] h-[460px] rounded-full opacity-65 blur-3xl animate-orb"
        style={{
          animationDelay: '-5s',
          background:
            'radial-gradient(circle, rgba(221, 214, 254, 0.55) 0%, rgba(238, 242, 255, 0.3) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />
      {/* Layer 2: Subtle Radial Hairline Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.38]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(37, 99, 235, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.04) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse 80% 65% at 50% 25%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 65% at 50% 25%, #000 35%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Centered on mobile, Editorial Left on Desktop */}
          <div className="lg:col-span-6 animate-fade-up flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Live Package & Registry Status Badge */}
            <PackageStatusBadge onNavigate={onNavigate} />

            {/* Headline */}
            <h1 className="text-[2rem] sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.032em] text-slate-900 leading-[1.09]">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                One toolkit.
              </span>{' '}
              Every{' '}
              <span className="bg-gradient-to-r from-slate-900 via-blue-700 to-indigo-600 bg-clip-text text-transparent">
                developer workflow.
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-[17px] text-slate-600 leading-relaxed max-w-xl">
              {PACKAGE_META.description}
            </p>

            {/* Full-Width on Mobile CLI Install Bar */}
            <div className="mt-7 w-full sm:w-auto sm:inline-flex max-w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 sm:pl-2 sm:pr-1.5 sm:py-1.5 rounded-2xl sm:rounded-full bg-white/92 border border-slate-200/90 shadow-2xs">
              <div
                className="flex items-center justify-center bg-slate-100/90 rounded-xl sm:rounded-full p-1 sm:p-0.5 shrink-0"
                role="tablist"
                aria-label="Package manager"
              >
                {PACKAGE_MANAGERS.map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    role="tab"
                    aria-selected={pkgManager === pm.id}
                    onClick={() => setPkgManager(pm.id)}
                    className={`flex-1 sm:flex-initial min-h-[36px] sm:min-h-0 px-3 sm:px-2.5 py-1.5 sm:py-1 rounded-lg sm:rounded-full text-xs sm:text-[11px] font-medium transition-all duration-200 cursor-pointer ${
                      pkgManager === pm.id
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {pm.id}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 min-w-0 px-1 sm:px-0">
                <code className="text-xs sm:text-[13px] font-mono text-slate-700 px-1.5 sm:px-2 truncate">
                  {currentCmd}
                </code>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 sm:px-2.5 sm:py-1.5 rounded-xl sm:rounded-full text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
                  aria-label={`Copy ${pkgManager} install command`}
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700" role="status" aria-live="polite">
                        Copied
                      </span>
                    </>
                  ) : (
                    <CopyIcon className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Primary & Secondary CTAs (Full-width on narrow mobile) */}
            <div className="mt-5 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="/docs"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate('/docs')
                  }
                }}
                className="group inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 hover:from-blue-600 hover:to-violet-600 shadow-[0_6px_18px_-4px_rgba(37,99,235,0.35)] transition-all duration-300"
              >
                <span>Read Documentation</span>
                <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <a
                href="/docs/api-reference"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate('/docs/api-reference')
                  }
                }}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-900 bg-white/90 border border-slate-200/90 hover:border-blue-300/80 shadow-2xs transition-colors"
              >
                <span>API Reference</span>
              </a>
            </div>
          </div>

          {/* Right Column: Large 3D rexdev kit Logo + Floating Glassmorphism Cards */}
          <div
            className="lg:col-span-6 relative min-h-[400px] sm:min-h-[450px] flex items-center justify-center animate-fade-up"
            style={{ animationDelay: '120ms' }}
          >
            {/* Decorative Soft Rings Behind 3D Stage */}
            <div
              className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[420px] sm:h-[420px] rounded-full border border-blue-200/50 bg-gradient-to-br from-blue-50/40 via-white/30 to-violet-50/40"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] rounded-full border border-violet-200/45"
              aria-hidden="true"
            />

            {/* 3D Logo Stage */}
            <div className="perspective-stage relative z-10 py-10 px-6">
              <div className="logo-3d-plate relative w-[240px] sm:w-[270px] h-[240px] sm:h-[270px]">
                {/* Back Plate: Soft Lavender */}
                <div
                  className="absolute inset-0 rounded-[38px] bg-gradient-to-br from-violet-200/80 via-indigo-100/70 to-blue-100/80 border border-white/80 shadow-xl"
                  style={{ transform: 'translateZ(-28px) translateX(16px) translateY(16px)' }}
                  aria-hidden="true"
                />

                {/* Middle Plate: Ice Blue Frosted Layer */}
                <div
                  className="absolute inset-0 rounded-[38px] bg-gradient-to-br from-sky-100/85 via-white/80 to-blue-100/85 backdrop-blur-xl border border-white/90 shadow-lg"
                  style={{ transform: 'translateZ(-12px) translateX(8px) translateY(8px)' }}
                  aria-hidden="true"
                />

                {/* Front Main 3D Emblem Card */}
                <div
                  className="relative w-full h-full rounded-[38px] bg-gradient-to-br from-white via-[#F8FAFF] to-[#EEF4FF] border border-white shadow-[0_28px_60px_-15px_rgba(37,99,235,0.28),0_12px_28px_-10px_rgba(139,92,246,0.16),inset_0_2px_0_rgba(255,255,255,1)] flex flex-col items-center justify-center p-6 select-none"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {/* Glossy Top Specular Highlight */}
                  <div
                    className="pointer-events-none absolute inset-x-4 top-2 h-16 rounded-t-[30px] bg-gradient-to-b from-white/90 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Raised 3D Inner Icon Cube */}
                  <div
                    className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 shadow-[0_16px_32px_-8px_rgba(15,23,42,0.45),inset_0_1px_1px_rgba(255,255,255,0.22)] flex items-center justify-center mb-4"
                    style={{ transform: 'translateZ(26px)' }}
                  >
                    <svg viewBox="0 0 40 40" fill="none" className="w-11 h-11" aria-hidden="true">
                      <path
                        d="M11 14L17 20L11 26"
                        stroke="#FFFFFF"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M21 26H29"
                        stroke="#60A5FA"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <circle cx="28" cy="14" r="2.6" fill="#A78BFA" />
                    </svg>
                  </div>

                  {/* Brand Name */}
                  <div className="text-center" style={{ transform: 'translateZ(18px)' }}>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900">
                        Rex
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-sm">
                        DevKit
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] font-mono text-slate-500 tracking-wide">
                      {PACKAGE_META.npmName} • v{PACKAGE_META.version}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Glass Card 1: Top-Left (Zero Runtime Deps) */}
            <div className="hidden sm:flex surface-glass rounded-2xl px-4 py-3 items-center gap-3 absolute top-4 left-2 lg:-left-2 z-20 animate-float-slow">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center font-mono text-xs font-bold shadow-sm">
                0
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">Runtime Deps</p>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold font-mono text-slate-900">Zero</span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    tree-shakeable
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Glass Card 2: Top-Right (Type Safety) */}
            <div
              className="hidden sm:flex surface-glass rounded-2xl px-4 py-3 items-center gap-2.5 absolute top-8 right-0 lg:-right-3 z-20 animate-float-alt"
              style={{ animationDelay: '-1.5s' }}
            >
              <div className="w-8 h-8 rounded-xl bg-violet-50 border border-violet-200/80 text-violet-600 flex items-center justify-center">
                <ShieldIcon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">TypeScript</p>
                <p className="text-xs font-bold text-slate-900">Bundled .d.ts</p>
              </div>
            </div>

            {/* Floating Glass Card 3: Bottom-Left (ESM / CJS Format Toggle) */}
            <div
              className="hidden sm:flex surface-glass rounded-2xl px-4 py-3 items-center gap-3 absolute bottom-6 left-0 lg:-left-4 z-20 animate-float-alt"
              style={{ animationDelay: '-2.8s' }}
            >
              <div>
                <p className="text-[11px] font-medium text-slate-500">Module Targets</p>
                <p className="text-xs font-semibold text-slate-900 font-mono">
                  {moduleFormat === 'ESM' ? 'dist/index.js' : 'dist/index.cjs'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModuleFormat((m) => (m === 'ESM' ? 'CJS' : 'ESM'))}
                className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/80 hover:bg-blue-100 transition-colors cursor-pointer"
                aria-label="Toggle ESM or CJS target preview"
              >
                {moduleFormat}
              </button>
            </div>

            {/* Floating Glass Card 4: Bottom-Right (Implemented Core Suites) */}
            <div
              className="hidden sm:flex surface-glass rounded-2xl px-4 py-3 items-center gap-3 absolute bottom-4 right-2 lg:-right-2 z-20 animate-float-slow"
              style={{ animationDelay: '-3.5s' }}
            >
              <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200/80 text-blue-600 flex items-center justify-center">
                <LayersIcon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">Core Engine</p>
                <p className="text-xs font-bold text-slate-900">7 Active Suites</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
