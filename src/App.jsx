import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import BentoShowcase from './components/BentoShowcase'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'

const DocsPage = lazy(() => import('./components/DocsPage'))
const StatusPage = lazy(() => import('./components/StatusPage'))
const Playground = lazy(() => import('./components/Playground'))
const ToolkitLibrary = lazy(() => import('./components/ToolkitLibrary'))
const WorkflowSection = lazy(() => import('./components/WorkflowSection'))
const StatsAndCTA = lazy(() => import('./components/StatsAndCTA'))

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/docs') return '/docs/getting-started'
  if (clean === '/docs/api') return '/docs/api-reference'
  if (clean.startsWith('/docs/')) return clean
  if (clean === '/status') return '/status'
  return '/'
}

function SectionFallback() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
      <div className="h-32 rounded-3xl bg-slate-100/70 animate-pulse" aria-hidden="true" />
    </div>
  )
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  )

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((path, hashId) => {
    const normalized = normalizePath(path)
    const targetUrl = hashId ? `${normalized}#${hashId}` : normalized

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl)
    }
    setCurrentPath(normalized)

    requestAnimationFrame(() => {
      if (hashId) {
        const el = document.getElementById(hashId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
          return
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFDFF] text-slate-900 overflow-x-clip">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1 min-w-0">
        {currentPath.startsWith('/docs') ? (
          <Suspense fallback={<SectionFallback />}>
            <DocsPage activePath={currentPath} onNavigate={navigate} />
          </Suspense>
        ) : currentPath === '/status' ? (
          <Suspense fallback={<SectionFallback />}>
            <StatusPage onNavigate={navigate} />
          </Suspense>
        ) : (
          <>
            <Hero onNavigate={navigate} />
            <BentoShowcase onNavigate={navigate} />
            <Suspense fallback={<SectionFallback />}>
              <Playground onNavigate={navigate} />
              <ToolkitLibrary onNavigate={navigate} />
              <WorkflowSection />
              <StatsAndCTA onNavigate={navigate} />
            </Suspense>
          </>
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  )
}
