import { PACKAGE_META } from '../data/devkitData'
import { BrandMark } from './Icons'

export default function Footer({ onNavigate }) {
  const handleRoute = (e, path) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <footer className="border-t border-slate-900/[0.06] bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand Lockup: Logo + Rex DevKit side-by-side, centered on mobile, left-aligned on desktop */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            <BrandMark className="w-7 h-7 shrink-0" />
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-slate-900">Rex</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-50 to-violet-50 text-blue-700 border border-blue-200/70">
                DevKit
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            Modular JS &amp; TS developer toolkit by Rishi Biswas. [{PACKAGE_META.author}] .
          </p>
        </div>

        {/* Links + License: Centered on mobile, right-aligned on desktop */}
        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-3 sm:gap-5 text-xs font-medium text-slate-500">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a
              href="/status"
              onClick={(e) => handleRoute(e, '/status')}
              className="hover:text-slate-900 transition-colors py-1"
            >
              Status
            </a>
            <a
              href="/docs"
              onClick={(e) => handleRoute(e, '/docs')}
              className="hover:text-slate-900 transition-colors py-1"
            >
              Documentation
            </a>
            <a
              href="/docs/api"
              onClick={(e) => handleRoute(e, '/docs/api')}
              className="hover:text-slate-900 transition-colors py-1"
            >
              API Reference
            </a>
            <a
              href={PACKAGE_META.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors py-1"
            >
              npm
            </a>
            <a
              href={PACKAGE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors py-1"
            >
              GitHub
            </a>
          </div>

          <span className="hidden sm:inline text-slate-300" aria-hidden="true">
            |
          </span>

          <span className="font-mono text-[11px] sm:text-xs text-slate-500">
            {PACKAGE_META.license} License • v{PACKAGE_META.version}
          </span>
        </div>
      </div>
    </footer>
  )
}
