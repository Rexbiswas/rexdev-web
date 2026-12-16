import { useEffect, useState } from 'react'
import { PACKAGE_META } from '../data/devkitData'
import {
  ArrowRightIcon,
  BrandMark,
  CloseIcon,
  GitHubIcon,
  MenuIcon,
} from './Icons'

const NAV_LINKS = [
  { id: 'overview', label: 'Overview', href: '/#overview' },
  { id: 'bento', label: 'Architecture', href: '/#bento' },
  { id: 'playground', label: 'Playground', href: '/#playground' },
  { id: 'library', label: 'Library', href: '/#library' },
  { id: 'workflow', label: 'Workflow', href: '/#workflow' },
  { id: 'docs', label: 'Docs', href: '/docs', isRoute: true },
  { id: 'status', label: 'Status', href: '/status', isRoute: true },
]

export default function Navbar({ currentPath = '/', onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('overview')
  const [mobileOpen, setMobileOpen] = useState(false)

  const isDocsRoute = currentPath.startsWith('/docs')
  const isStatusRoute = currentPath === '/status'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      if (isDocsRoute || isStatusRoute) return

      const offset = 160
      let current = 'overview'
      for (const item of NAV_LINKS) {
        if (item.isRoute) continue
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isDocsRoute, isStatusRoute])

  // Lock background scroll & handle Escape when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const handleNavClick = (e, item) => {
    if (!onNavigate) return
    e.preventDefault()
    setMobileOpen(false)
    if (item.isRoute) {
      onNavigate(item.href)
    } else {
      setActiveId(item.id)
      onNavigate('/', item.id)
    }
  }

  const isLinkActive = (item) => {
    if (item.id === 'docs') return isDocsRoute
    if (item.id === 'status') return isStatusRoute
    return !isDocsRoute && !isStatusRoute && activeId === item.id
  }

  return (
    <>
      <header className="sticky top-3 sm:top-4 z-50 px-3 sm:px-6 pointer-events-none">
        <div className="mx-auto max-w-6xl pointer-events-auto">
          <div
            className={`relative flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 h-14 sm:h-[60px] rounded-full transition-all duration-300 ${
              scrolled
                ? 'bg-white/85 backdrop-blur-2xl border border-white/90 shadow-[0_14px_38px_-12px_rgba(37,99,235,0.16),0_4px_14px_-4px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.95)]'
                : 'bg-white/70 backdrop-blur-xl border border-slate-200/75 shadow-[0_8px_26px_-10px_rgba(37,99,235,0.09),inset_0_1px_0_rgba(255,255,255,0.85)]'
            }`}
          >
            {/* Left: Brand Lockup */}
            <a
              href="/"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  onNavigate('/', 'overview')
                }
              }}
              className="flex items-center gap-2 sm:gap-2.5 pl-1 pr-2 py-1 rounded-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 min-h-[44px]"
            >
              <div className="relative flex items-center justify-center">
                <BrandMark className="w-7 h-7 transition-transform duration-300 group-hover:scale-105" />
              </div>
              <span className="flex items-center gap-1.5 tracking-tight">
                <span className="text-[16px] font-bold text-slate-900">Rex</span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-2xs">
                  DevKit
                </span>
              </span>
              <span className="hidden xl:inline-flex items-center gap-1 ml-1 text-[10px] font-mono text-slate-500 bg-slate-100/90 border border-slate-200/70 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                v{PACKAGE_META.version}
              </span>
            </a>

            {/* Center: Desktop Segmented Pill Track */}
            <nav
              className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-slate-100/75 border border-slate-200/65"
              aria-label="Primary"
            >
              {NAV_LINKS.map((item) => {
                const isActive = isLinkActive(item)
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'bg-white text-slate-900 font-semibold shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12)]'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>

            {/* Compact Nav for Tablet (md) */}
            <nav className="hidden md:flex lg:hidden items-center gap-1" aria-label="Primary">
              {NAV_LINKS.filter((l) => l.id !== 'status').map((item) => {
                const isActive = isLinkActive(item)
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`px-2.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </nav>

            {/* Right: GitHub + API Docs CTA */}
            <div className="hidden md:flex items-center gap-2">
              <a
                href={PACKAGE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-700 hover:text-slate-900 bg-white/85 hover:bg-white border border-slate-200/85 hover:border-blue-300/80 shadow-2xs transition-all"
                aria-label="Open Rex DevKit on GitHub"
              >
                <GitHubIcon className="w-3.5 h-3.5 text-slate-800" />
                <span>GitHub</span>
              </a>

              <a
                href="/docs/api-reference"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault()
                    onNavigate('/docs/api-reference')
                  }
                }}
                className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-slate-900 via-slate-800 to-blue-900 hover:from-blue-600 hover:to-violet-600 shadow-[0_6px_18px_-4px_rgba(37,99,235,0.38)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>API Docs</span>
                <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Mobile Hamburger Button (44px accessible target) */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-slate-700 hover:text-slate-900 bg-slate-100/80 hover:bg-slate-200/80 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-in Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="fixed inset-0 bg-slate-900/35 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        <div
          className={`fixed top-0 right-0 bottom-0 w-80 max-w-[86vw] bg-white/95 backdrop-blur-2xl border-l border-slate-200/80 shadow-2xl p-5 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BrandMark className="w-7 h-7" />
                <span className="text-base font-bold text-slate-900">Rex DevKit</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full text-slate-600 hover:bg-slate-100 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-4 space-y-1" aria-label="Mobile primary">
              {NAV_LINKS.map((item) => {
                const isActive = isLinkActive(item)
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`flex items-center justify-between px-4 min-h-[44px] rounded-2xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-50 to-violet-50 text-blue-700 font-semibold border border-blue-200/60'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/80'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                  </a>
                )
              })}
            </nav>
          </div>

          {/* Drawer Footer: GitHub, npm, and API Docs */}
          <div className="pt-4 mt-6 border-t border-slate-100 space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={PACKAGE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-2xl text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/80"
              >
                <GitHubIcon className="w-4 h-4 text-slate-800" />
                <span>GitHub</span>
              </a>
              <a
                href={PACKAGE_META.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-2xl text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/80 font-mono"
              >
                npm
              </a>
            </div>

            <a
              href="/docs/api-reference"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault()
                  setMobileOpen(false)
                  onNavigate('/docs/api-reference')
                }
              }}
              className="flex items-center justify-center gap-2 w-full min-h-[44px] px-4 rounded-2xl text-xs font-semibold text-white bg-gradient-to-r from-slate-900 via-blue-900 to-violet-900"
            >
              <span>Explore API Reference</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
